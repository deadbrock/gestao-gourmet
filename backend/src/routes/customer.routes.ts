import { Router } from 'express';
import { CustomerController } from '../controllers/CustomerController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new CustomerController();

router.get('/', authMiddleware, controller.list);
router.get('/:id', authMiddleware, controller.get);
router.post('/', authMiddleware, controller.create);
router.put('/:id', authMiddleware, controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.get('/phone/:phone', authMiddleware, controller.getByPhone);
router.get('/top/spenders', authMiddleware, controller.topSpenders);

export default router;
