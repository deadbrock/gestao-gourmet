import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new AuthController();

router.post('/login', controller.login);
router.post('/register', controller.register);
router.get('/me', authMiddleware, controller.me);
router.put('/profile', authMiddleware, controller.updateProfile);
router.put('/password', authMiddleware, controller.changePassword);

export default router;
