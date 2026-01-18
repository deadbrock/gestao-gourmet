import { Router } from 'express';
import { ChatbotController } from '../controllers/ChatbotController';

const router = Router();
const controller = new ChatbotController();

// Endpoints públicos para o chatbot
router.post('/webhook', controller.webhook);
router.post('/orders', controller.createOrder);
router.get('/orders/:chatbotId', controller.getOrderStatus);
router.get('/products', controller.getProducts);
router.get('/services', controller.getServices);
router.post('/customers', controller.createCustomer);
router.get('/customers/:phone', controller.getCustomer);

export default router;
