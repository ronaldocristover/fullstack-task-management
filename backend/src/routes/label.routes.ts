import { Hono } from 'hono';
import { LabelController } from '../controllers/label.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = new Hono();
const labelController = new LabelController();

router.use('*', authMiddleware);

router.get('/', labelController.getLabels);
router.post('/', labelController.createLabel);
router.put('/:id', labelController.updateLabel);
router.delete('/:id', labelController.deleteLabel);

export default router;

