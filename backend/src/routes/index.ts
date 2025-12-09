import { Hono } from 'hono';
import authRoutes from './auth.routes';
import workspaceRoutes from './workspace.routes';
import taskRoutes from './task.routes';
import columnRoutes from './column.routes';
import labelRoutes from './label.routes';
import userRoutes from './user.routes';

const router = new Hono();

router.route('/api/auth', authRoutes);
router.route('/api/workspaces', workspaceRoutes);
router.route('/api/tasks', taskRoutes);
router.route('/api/columns', columnRoutes);
router.route('/api/labels', labelRoutes);
router.route('/api/users', userRoutes);

export default router;

