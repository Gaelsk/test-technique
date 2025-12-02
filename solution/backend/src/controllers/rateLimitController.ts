import { Request, Response } from 'express';
import { getRateLimitStats } from '../middleware/advancedRateLimiter';

export const getRateLimitStatsController = async (req: Request, res: Response): Promise<void> => {
  try {
    // In a real app, check if user is admin
    // const isAdmin = (req as any).user?.role === 'admin';
    // if (!isAdmin) {
    //   res.status(403).json({ success: false, message: 'Forbidden' });
    //   return;
    // }

    const stats = await getRateLimitStats();

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get rate limit stats'
    });
  }
};

