import { Router } from 'express';
import { Request, Response } from 'express';
import { liveEventStatsService } from '../services/liveEventStatsService';
import Joi from 'joi';
import { validate } from '../middleware/validation';

const router = Router();

router.get(
  '/:eventId/stats',
  validate(Joi.object({ eventId: Joi.string().required() })),
  async (req: Request, res: Response) => {
    try {
      const { eventId } = req.params;
      const stats = await liveEventStatsService.getLiveEventStats(eventId);

      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to get event stats'
      });
    }
  }
);

export default router;

