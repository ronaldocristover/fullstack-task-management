import { Hono } from 'hono';
import { TaskController } from '../controllers/task.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate, validateQuery } from '../middlewares/validator.middleware';
import {
  createTaskSchema,
  updateTaskSchema,
  reorderTaskSchema,
  taskFiltersSchema,
} from '../validators/task.validator';

const router = new Hono();
const taskController = new TaskController();

router.use('*', authMiddleware);

router.get('/', validateQuery(taskFiltersSchema), taskController.getTasks);
router.get('/archived', validateQuery(taskFiltersSchema), taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.put('/:id', validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.post('/reorder', validate(reorderTaskSchema), taskController.reorderTask);
router.post('/:id/archive', taskController.archiveTask);
router.post('/:id/unarchive', taskController.unarchiveTask);

export default router;

