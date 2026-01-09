
import { Router } from 'express';
import * as matchController from '../controllers/matchController.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';

const router = Router();

router.post('/', authenticate, requireAdmin, matchController.createMatch);
router.patch('/:id/assign', authenticate, requireAdmin, matchController.assignPlayers);
router.patch('/:id/score', authenticate, requireAdmin, matchController.updateScores);
router.patch('/:id/complete', authenticate, requireAdmin, matchController.markComplete);
router.get('/', matchController.getMatches);

export default router;
