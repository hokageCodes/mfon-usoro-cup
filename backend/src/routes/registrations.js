
import { Router } from 'express';
import * as registrationController from '../controllers/registrationController.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';
import { body } from 'express-validator';
import { validate } from '../middlewares/validate.js';

const router = Router();

router.post(
	'/',
	validate([
		body('name').notEmpty().withMessage('Name is required'),
		body('email').isEmail().withMessage('Valid email is required'),
		body('phone').notEmpty().withMessage('Phone is required'),
		body('gender').isIn(['male', 'female']).withMessage('Gender must be male or female'),
		body('state').notEmpty().withMessage('State is required'),
		body('year').isInt({ min: 2000 }).withMessage('Year is required'),
	]),
	registrationController.createRegistration
);
router.get('/', authenticate, requireAdmin, registrationController.getAllRegistrations); // admin only
router.patch('/:id/approve', authenticate, requireAdmin, registrationController.approveRegistration);
router.patch('/:id/reject', authenticate, requireAdmin, registrationController.rejectRegistration);

export default router;
