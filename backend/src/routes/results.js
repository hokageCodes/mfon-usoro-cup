
import { Router } from 'express';
import * as resultController from '../controllers/resultController.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';

const router = Router();

router.get('/', resultController.getResults);
router.post('/:id/publish', authenticate, requireAdmin, resultController.publishResult);

export default router;
