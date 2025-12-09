import { Hono } from 'hono';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validator.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';
import { registerSchema, loginSchema, updateProfileSchema, updatePasswordSchema } from '../validators/auth.validator';

const router = new Hono();
const authController = new AuthController();

// Public routes
router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.put('/profile', authMiddleware, validate(updateProfileSchema), authController.updateProfile);
router.put('/password', authMiddleware, validate(updatePasswordSchema), authController.updatePassword);

export default router;

