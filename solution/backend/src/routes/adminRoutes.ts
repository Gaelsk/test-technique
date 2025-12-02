import { Router } from 'express';
import { getRateLimitStatsController } from '../controllers/rateLimitController';

const router = Router();

router.get('/rate-limit/stats', getRateLimitStatsController);

export default router;

