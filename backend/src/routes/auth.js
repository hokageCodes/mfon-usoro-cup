import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import { body } from 'express-validator';
import { validate } from '../middlewares/validate.js';

const router = Router();

router.post(
	'/login',
	validate([
		body('email').isEmail().withMessage('Valid email is required'),
		body('password').notEmpty().withMessage('Password is required'),
	]),
	authController.login
);
router.post('/refresh', authController.refreshToken);

export default router;
