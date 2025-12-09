import { Hono } from 'hono';
import { WorkspaceController } from '../controllers/workspace.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validator.middleware';
import { createWorkspaceSchema, updateWorkspaceSchema } from '../validators/workspace.validator';

const router = new Hono();
const workspaceController = new WorkspaceController();

router.use('*', authMiddleware);

router.get('/', workspaceController.getWorkspaces);
router.get('/:id', workspaceController.getWorkspaceById);
router.post('/', validate(createWorkspaceSchema), workspaceController.createWorkspace);
router.put('/:id', validate(updateWorkspaceSchema), workspaceController.updateWorkspace);
router.delete('/:id', workspaceController.deleteWorkspace);

export default router;

