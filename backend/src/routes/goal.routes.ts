import { Router } from 'express';
import { GoalController } from '../controllers/GoalController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new GoalController();

router.get('/', authMiddleware, controller.list);
router.get('/:id', authMiddleware, controller.get);
router.post('/', authMiddleware, controller.create);
router.put('/:id', authMiddleware, controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.get('/status/:status', authMiddleware, controller.listByStatus);
router.get('/type/:type', authMiddleware, controller.listByType);
router.patch('/:id/update-progress', authMiddleware, controller.updateProgress);

export default router;
