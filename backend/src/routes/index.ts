import { Router } from 'express';
import authRoutes from './auth.routes';
import productRoutes from './product.routes';
import serviceRoutes from './service.routes';
import orderRoutes from './order.routes';
import customerRoutes from './customer.routes';
import financeRoutes from './finance.routes';
import analyticsRoutes from './analytics.routes';
import goalRoutes from './goal.routes';
import campaignRoutes from './campaign.routes';
import chatbotRoutes from './chatbot.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/services', serviceRoutes);
router.use('/orders', orderRoutes);
router.use('/customers', customerRoutes);
router.use('/finance', financeRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/goals', goalRoutes);
router.use('/campaigns', campaignRoutes);
router.use('/chatbot', chatbotRoutes);

export default router;
