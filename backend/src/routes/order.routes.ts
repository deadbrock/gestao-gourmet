import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new OrderController();

router.get('/', authMiddleware, controller.list);
router.get('/:id', authMiddleware, controller.get);
router.post('/', authMiddleware, controller.create);
router.put('/:id', authMiddleware, controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.patch('/:id/status', authMiddleware, controller.updateStatus);
router.patch('/:id/payment', authMiddleware, controller.updatePayment);
router.get('/customer/:customerId', authMiddleware, controller.listByCustomer);
router.get('/status/:status', authMiddleware, controller.listByStatus);

export default router;
