import { Router } from 'express';
import { ServiceController } from '../controllers/ServiceController';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();
const controller = new ServiceController();

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', authMiddleware, upload.single('image'), controller.create);
router.put('/:id', authMiddleware, upload.single('image'), controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.patch('/:id/toggle', authMiddleware, controller.toggleActive);
router.get('/type/:type', controller.listByType);

export default router;
