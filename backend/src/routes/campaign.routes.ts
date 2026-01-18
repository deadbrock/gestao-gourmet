import { Router } from 'express';
import { CampaignController } from '../controllers/CampaignController';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();
const controller = new CampaignController();

router.get('/', authMiddleware, controller.list);
router.get('/:id', authMiddleware, controller.get);
router.post('/', authMiddleware, upload.single('media'), controller.create);
router.put('/:id', authMiddleware, upload.single('media'), controller.update);
router.delete('/:id', authMiddleware, controller.delete);
router.patch('/:id/status', authMiddleware, controller.updateStatus);
router.patch('/:id/metrics', authMiddleware, controller.updateMetrics);
router.get('/performance/summary', authMiddleware, controller.getPerformanceSummary);

export default router;
