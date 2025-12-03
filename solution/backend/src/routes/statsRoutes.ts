import { Router } from 'express';
import { Request, Response } from 'express';
import { liveEventStatsService } from '../services/liveEventStatsService';
import Joi from 'joi';
import { validate } from '../middleware/validation';

const router = Router();

/**
 * @swagger
 * /api/live-events/{eventId}/stats:
 *   get:
 *     summary: Récupérer les statistiques d'un événement live
 *     tags: [Statistics]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'événement live
 *     responses:
 *       200:
 *         description: Statistiques récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/LiveEventStats'
 *       400:
 *         description: Erreur lors de la récupération des statistiques
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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
