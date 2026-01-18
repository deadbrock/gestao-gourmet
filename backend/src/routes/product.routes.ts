import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();
const controller = new ProductController();

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', authMiddleware, upload.single('image'), controller.create);
router.put('/:id', authMiddleware, upload.single('image'), controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.patch('/:id/toggle', authMiddleware, controller.toggleActive);
router.get('/category/:category', controller.listByCategory);
router.get('/low-stock/alert', authMiddleware, controller.lowStockAlert);

export default router;
