import { Router } from 'express';
import authRoutes from './auth.js';
import registrationRoutes from './registrations.js';
import matchRoutes from './matches.js';
import resultRoutes from './results.js';
import mediaRoutes from './media.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/registrations', registrationRoutes);
router.use('/matches', matchRoutes);
router.use('/results', resultRoutes);
router.use('/media', mediaRoutes);

// Health check
router.get('/', (req, res) => res.json({ message: 'API is working' }));

export default router;
