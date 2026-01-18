import { Router } from 'express';
import { AnalyticsController } from '../controllers/AnalyticsController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new AnalyticsController();

router.get('/dashboard', authMiddleware, controller.getDashboard);
router.get('/sales-by-period', authMiddleware, controller.getSalesByPeriod);
router.get('/sales-by-product', authMiddleware, controller.getSalesByProduct);
router.get('/sales-by-category', authMiddleware, controller.getSalesByCategory);
router.get('/customer-growth', authMiddleware, controller.getCustomerGrowth);
router.get('/revenue-trends', authMiddleware, controller.getRevenueTrends);
router.get('/low-sales-periods', authMiddleware, controller.getLowSalesPeriods);
router.get('/top-products', authMiddleware, controller.getTopProducts);
router.get('/performance', authMiddleware, controller.getPerformanceMetrics);

export default router;
