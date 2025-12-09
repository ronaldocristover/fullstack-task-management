import { Hono } from 'hono';
import { ColumnController } from '../controllers/column.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validator.middleware';
import { createColumnSchema, updateColumnSchema, reorderColumnsSchema } from '../validators/column.validator';

const router = new Hono();
const columnController = new ColumnController();

router.use('*', authMiddleware);

router.get('/', columnController.getColumns);
router.post('/', validate(createColumnSchema), columnController.createColumn);
router.put('/:id', validate(updateColumnSchema), columnController.updateColumn);
router.delete('/:id', columnController.deleteColumn);
router.post('/reorder', validate(reorderColumnsSchema), columnController.reorderColumns);

export default router;

