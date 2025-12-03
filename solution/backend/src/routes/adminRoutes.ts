import { Router } from 'express';
import { getRateLimitStatsController } from '../controllers/rateLimitController';

const router = Router();

/**
 * @swagger
 * /api/admin/rate-limit/stats:
 *   get:
 *     summary: Récupérer les statistiques de rate limiting
 *     description: Endpoint admin pour visualiser les statistiques de rate limiting (IPs, violations, bans)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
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
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/RateLimitStats'
 *       403:
 *         description: Accès refusé (admin uniquement)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/rate-limit/stats', getRateLimitStatsController);

export default router;
