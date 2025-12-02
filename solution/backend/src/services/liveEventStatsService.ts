import { LiveEvent } from '../models/LiveEvent';
import { Order } from '../models/Order';
import { Product } from '../models/Product';
import { getRedis } from '../config/redis';
import { LiveEventStats, ParticipantStats } from '../types';
import mongoose from 'mongoose';

const CACHE_TTL = 60; // 1 minute

export class LiveEventStatsService {
  async getLiveEventStats(eventId: string): Promise<LiveEventStats> {
    const redis = getRedis();

    // Try cache first
    const cacheKey = `stats:${eventId}`;
    const cached = await redis.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }

    // Use MongoDB aggregation for optimal performance
    const event = await LiveEvent.findById(eventId).lean<{
      participants?: Array<{
        sellerId: number;
        storeName?: string;
        sellerName?: string;
        status?: string;
      }>;
      viewerCount?: number;
    }>();
    
    if (!event) {
      throw new Error('Event not found');
    }

    // Single aggregation pipeline to get all stats
    const aggregationResult = await Order.aggregate([
      {
        $match: {
          liveEventId: new mongoose.Types.ObjectId(eventId),
          status: 'completed'
        }
      },
      {
        $group: {
          _id: '$sellerId',
          totalSales: { $sum: '$total' },
          orderCount: { $sum: 1 }
        }
      }
    ]);

    const participantSalesMap = new Map<number, number>();
    let totalSales = 0;

    aggregationResult.forEach((result: any) => {
      participantSalesMap.set(result._id, result.totalSales);
      totalSales += result.totalSales;
    });

    const participants: ParticipantStats[] = (event.participants || []).map((participant) => ({
      sellerId: participant.sellerId,
      sales: participantSalesMap.get(participant.sellerId) || 0
    }));

    // Count products for this event
    const productCount = await Product.countDocuments({ 
      liveEventId: new mongoose.Types.ObjectId(eventId) 
    });

    const stats: LiveEventStats = {
      totalViewers: event.viewerCount || 0,
      totalSales,
      totalProducts: productCount,
      participants
    };

    // Cache the result
    await redis.set(cacheKey, JSON.stringify(stats), { EX: CACHE_TTL });

    return stats;
  }
}

export const liveEventStatsService = new LiveEventStatsService();

