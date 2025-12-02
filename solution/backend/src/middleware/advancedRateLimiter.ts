import { Request, Response, NextFunction } from 'express';
import { getRedis } from '../config/redis';
import { RateLimitConfig, RateLimitStats } from '../types';

type RateLimitLevel = 'strict' | 'normal' | 'loose';

const RATE_LIMIT_CONFIGS: Record<RateLimitLevel, RateLimitConfig> = {
  strict: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 10,
    level: 'strict'
  },
  normal: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 60,
    level: 'normal'
  },
  loose: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 200,
    level: 'loose'
  }
};

const BAN_CONFIG = {
  violationsThreshold: 5,
  violationsWindowMs: 15 * 60 * 1000, // 15 minutes
  banDurationMs: 30 * 60 * 1000 // 30 minutes
};

export const advancedRateLimiter = (level: RateLimitLevel = 'normal') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const redis = getRedis();
    const config = RATE_LIMIT_CONFIGS[level];

    // Get identifier (IP or user ID)
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const userId = (req as any).user?.id;
    const identifier = userId ? `user:${userId}` : `ip:${ip}`;

    // Check if banned
    const banKey = `ban:${identifier}`;
    const bannedUntil = await redis.get(banKey);
    
    if (bannedUntil) {
      const banTime = parseInt(bannedUntil, 10);
      if (banTime > Date.now()) {
        const remainingSeconds = Math.ceil((banTime - Date.now()) / 1000);
        
        res.setHeader('X-RateLimit-Limit', config.maxRequests.toString());
        res.setHeader('X-RateLimit-Remaining', '0');
        res.setHeader('X-RateLimit-Reset', new Date(banTime).toISOString());
        res.setHeader('Retry-After', remainingSeconds.toString());
        
        console.warn(`[Rate Limit] Blocked ${identifier} - banned until ${new Date(banTime).toISOString()}`);
        
        return res.status(429).json({
          success: false,
          message: 'Too many requests. You have been temporarily banned.',
          retryAfter: remainingSeconds
        });
      } else {
        // Ban expired, remove it
        await redis.del(banKey);
      }
    }

    // Check violations
    const violationsKey = `violations:${identifier}`;
    const violations = await redis.get(violationsKey);
    const violationCount = violations ? parseInt(violations, 10) : 0;

    // Rate limit key
    const rateLimitKey = `ratelimit:${level}:${identifier}`;
    const current = await redis.get(rateLimitKey);
    const currentCount = current ? parseInt(current, 10) : 0;

    // Check if limit exceeded
    if (currentCount >= config.maxRequests) {
      // Increment violations
      const newViolationCount = violationCount + 1;
      await redis.set(violationsKey, newViolationCount.toString(), { EX: Math.ceil(BAN_CONFIG.violationsWindowMs / 1000) });

      // Check if should ban
      if (newViolationCount >= BAN_CONFIG.violationsThreshold) {
        const banUntil = Date.now() + BAN_CONFIG.banDurationMs;
        await redis.set(banKey, banUntil.toString(), { EX: Math.ceil(BAN_CONFIG.banDurationMs / 1000) });
        
        console.warn(`[Rate Limit] Banned ${identifier} for ${BAN_CONFIG.banDurationMs / 1000 / 60} minutes`);
        
        res.setHeader('X-RateLimit-Limit', config.maxRequests.toString());
        res.setHeader('X-RateLimit-Remaining', '0');
        res.setHeader('Retry-After', (BAN_CONFIG.banDurationMs / 1000).toString());
        
        return res.status(429).json({
          success: false,
          message: 'Too many requests. You have been temporarily banned.',
          retryAfter: Math.ceil(BAN_CONFIG.banDurationMs / 1000)
        });
      }

      const resetTime = Date.now() + config.windowMs;
      res.setHeader('X-RateLimit-Limit', config.maxRequests.toString());
      res.setHeader('X-RateLimit-Remaining', '0');
      res.setHeader('X-RateLimit-Reset', new Date(resetTime).toISOString());
      
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.'
      });
    }

    // Increment counter
    const newCount = currentCount + 1;
    await redis.set(rateLimitKey, newCount.toString(), { EX: Math.ceil(config.windowMs / 1000) });

    // Set headers
    const remaining = config.maxRequests - newCount;
    const resetTime = Date.now() + config.windowMs;
    
    res.setHeader('X-RateLimit-Limit', config.maxRequests.toString());
    res.setHeader('X-RateLimit-Remaining', remaining.toString());
    res.setHeader('X-RateLimit-Reset', new Date(resetTime).toISOString());

    next();
  };
};

export const getRateLimitStats = async (): Promise<RateLimitStats[]> => {
  const redis = getRedis();
  const stats: RateLimitStats[] = [];

  // Get all rate limit keys
  const keys = await redis.keys('ratelimit:*');
  const banKeys = await redis.keys('ban:*');
  const violationKeys = await redis.keys('violations:*');

  const processed = new Set<string>();

  // Process rate limit keys
  for (const key of keys) {
    const parts = key.split(':');
    const identifier = parts.slice(2).join(':');
    
    if (processed.has(identifier)) continue;
    processed.add(identifier);

    const isIP = identifier.startsWith('ip:');
    const isUser = identifier.startsWith('user:');
    
    const ip = isIP ? identifier.replace('ip:', '') : undefined;
    const userId = isUser ? parseInt(identifier.replace('user:', ''), 10) : undefined;

    const banKey = `ban:${identifier}`;
    const bannedUntilStr = await redis.get(banKey);
    const bannedUntil = bannedUntilStr ? new Date(parseInt(bannedUntilStr, 10)) : undefined;

    const violationsKey = `violations:${identifier}`;
    const violationsStr = await redis.get(violationsKey);
    const violations = violationsStr ? parseInt(violationsStr, 10) : 0;

    const requests = parseInt(await redis.get(key) || '0', 10);

    stats.push({
      ip: ip || 'unknown',
      userId,
      violations,
      bannedUntil,
      requests
    });
  }

  return stats;
};

