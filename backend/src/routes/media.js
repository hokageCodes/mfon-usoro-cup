
import { Router } from 'express';
import * as mediaController from '../controllers/mediaController.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.post('/upload', authenticate, requireAdmin, upload.single('file'), mediaController.uploadMedia);
router.get('/', mediaController.getMedia);
router.patch('/:id/publish', authenticate, requireAdmin, mediaController.publishMedia);
router.patch('/:id/unpublish', authenticate, requireAdmin, mediaController.unpublishMedia);

export default router;
