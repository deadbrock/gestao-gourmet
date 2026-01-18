import { Router } from 'express';
import { FinanceController } from '../controllers/FinanceController';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();
const controller = new FinanceController();

router.get('/transactions', authMiddleware, controller.listTransactions);
router.get('/transactions/:id', authMiddleware, controller.getTransaction);
router.post('/transactions', authMiddleware, upload.single('attachment'), controller.createTransaction);
router.put('/transactions/:id', authMiddleware, upload.single('attachment'), controller.updateTransaction);
router.delete('/transactions/:id', authMiddleware, controller.deleteTransaction);

// Relatórios financeiros
router.get('/summary', authMiddleware, controller.getSummary);
router.get('/monthly-report', authMiddleware, controller.getMonthlyReport);
router.get('/cash-flow', authMiddleware, controller.getCashFlow);
router.get('/categories', authMiddleware, controller.getCategoriesSummary);
router.get('/profit-loss', authMiddleware, controller.getProfitLoss);

export default router;
