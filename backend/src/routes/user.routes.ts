import { Hono } from 'hono';
import { UserController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = new Hono();
const userController = new UserController();

router.use('*', authMiddleware);

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);

export default router;

