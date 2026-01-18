import { Request, Response } from 'express';
import { Transaction, Order } from '../models';
import { Op } from 'sequelize';
import moment from 'moment';

export class FinanceController {
  async listTransactions(req: Request, res: Response) {
    try {
      const { 
        type, 
        category, 
        status, 
        startDate, 
        endDate, 
        page = 1, 
        limit = 20 
      } = req.query;

      const where: any = {};

      if (type) {
        where.type = type;
      }

      if (category) {
        where.category = category;
      }

      if (status) {
        where.status = status;
      }

      if (startDate && endDate) {
        where.date = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: transactions, count } = await Transaction.findAndCountAll({
        where,
        include: [
          { association: 'order', required: false },
          { association: 'user', required: false },
        ],
        limit: Number(limit),
        offset,
        order: [['date', 'DESC']],
      });

      return res.json({
        transactions,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List transactions error:', error);
      return res.status(500).json({ error: 'Erro ao listar transações' });
    }
  }

  async getTransaction(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const transaction = await Transaction.findByPk(id, {
        include: [
          { association: 'order' },
          { association: 'user' },
        ],
      });

      if (!transaction) {
        return res.status(404).json({ error: 'Transação não encontrada' });
      }

      return res.json(transaction);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar transação' });
    }
  }

  async createTransaction(req: Request, res: Response) {
    try {
      const data = req.body;
      const userId = req.userId;

      if (req.file) {
        data.attachment = `/uploads/${req.file.filename}`;
      }

      const transaction = await Transaction.create({
        ...data,
        userId,
      });

      return res.status(201).json(transaction);
    } catch (error) {
      console.error('Create transaction error:', error);
      return res.status(500).json({ error: 'Erro ao criar transação' });
    }
  }

  async updateTransaction(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const transaction = await Transaction.findByPk(id);

      if (!transaction) {
        return res.status(404).json({ error: 'Transação não encontrada' });
      }

      if (req.file) {
        data.attachment = `/uploads/${req.file.filename}`;
      }

      await transaction.update(data);

      return res.json(transaction);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar transação' });
    }
  }

  async deleteTransaction(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const transaction = await Transaction.findByPk(id);

      if (!transaction) {
        return res.status(404).json({ error: 'Transação não encontrada' });
      }

      await transaction.destroy();

      return res.json({ message: 'Transação excluída com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir transação' });
    }
  }

  async getSummary(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      const where: any = { status: 'confirmado' };

      if (startDate && endDate) {
        where.date = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const [revenues, expenses] = await Promise.all([
        Transaction.sum('amount', {
          where: { ...where, type: 'receita' },
        }),
        Transaction.sum('amount', {
          where: { ...where, type: 'despesa' },
        }),
      ]);

      const totalRevenue = revenues || 0;
      const totalExpense = expenses || 0;
      const profit = totalRevenue - totalExpense;
      const profitMargin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

      return res.json({
        totalRevenue,
        totalExpense,
        profit,
        profitMargin: profitMargin.toFixed(2),
      });
    } catch (error) {
      console.error('Get summary error:', error);
      return res.status(500).json({ error: 'Erro ao buscar resumo financeiro' });
    }
  }

  async getMonthlyReport(req: Request, res: Response) {
    try {
      const { year = new Date().getFullYear(), months = 12 } = req.query;

      const startDate = moment().year(Number(year)).startOf('year').toDate();
      const endDate = moment().year(Number(year)).endOf('year').toDate();

      const transactions = await Transaction.findAll({
        where: {
          date: {
            [Op.between]: [startDate, endDate],
          },
          status: 'confirmado',
        },
        attributes: ['type', 'amount', 'date'],
      });

      const monthlyData: any[] = [];

      for (let i = 0; i < Number(months); i++) {
        const month = moment().year(Number(year)).month(i);
        const monthStart = month.startOf('month').toDate();
        const monthEnd = month.endOf('month').toDate();

        const monthTransactions = transactions.filter(t => {
          const transDate = new Date(t.date);
          return transDate >= monthStart && transDate <= monthEnd;
        });

        const revenue = monthTransactions
          .filter(t => t.type === 'receita')
          .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

        const expense = monthTransactions
          .filter(t => t.type === 'despesa')
          .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

        monthlyData.push({
          month: month.format('MMMM'),
          monthNumber: i + 1,
          year: Number(year),
          revenue,
          expense,
          profit: revenue - expense,
        });
      }

      return res.json(monthlyData);
    } catch (error) {
      console.error('Get monthly report error:', error);
      return res.status(500).json({ error: 'Erro ao gerar relatório mensal' });
    }
  }

  async getCashFlow(req: Request, res: Response) {
    try {
      const { startDate, endDate, groupBy = 'day' } = req.query;

      const where: any = { status: 'confirmado' };

      if (startDate && endDate) {
        where.date = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const transactions = await Transaction.findAll({
        where,
        order: [['date', 'ASC']],
      });

      let balance = 0;
      const cashFlow: any[] = [];

      transactions.forEach(t => {
        const amount = parseFloat(t.amount.toString());
        if (t.type === 'receita') {
          balance += amount;
        } else {
          balance -= amount;
        }

        cashFlow.push({
          date: t.date,
          type: t.type,
          amount,
          balance,
          category: t.category,
          description: t.description,
        });
      });

      return res.json(cashFlow);
    } catch (error) {
      console.error('Get cash flow error:', error);
      return res.status(500).json({ error: 'Erro ao buscar fluxo de caixa' });
    }
  }

  async getCategoriesSummary(req: Request, res: Response) {
    try {
      const { startDate, endDate, type } = req.query;

      const where: any = { status: 'confirmado' };

      if (type) {
        where.type = type;
      }

      if (startDate && endDate) {
        where.date = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const transactions = await Transaction.findAll({
        where,
        attributes: ['category', 'type', 'amount'],
      });

      const categoriesMap = new Map();

      transactions.forEach(t => {
        const key = `${t.type}-${t.category}`;
        const current = categoriesMap.get(key) || { 
          category: t.category, 
          type: t.type, 
          total: 0 
        };
        current.total += parseFloat(t.amount.toString());
        categoriesMap.set(key, current);
      });

      const categories = Array.from(categoriesMap.values());

      return res.json(categories);
    } catch (error) {
      console.error('Get categories summary error:', error);
      return res.status(500).json({ error: 'Erro ao buscar resumo por categorias' });
    }
  }

  async getProfitLoss(req: Request, res: Response) {
    try {
      const { year = new Date().getFullYear() } = req.query;

      const startDate = moment().year(Number(year)).startOf('year').toDate();
      const endDate = moment().year(Number(year)).endOf('year').toDate();

      const transactions = await Transaction.findAll({
        where: {
          date: {
            [Op.between]: [startDate, endDate],
          },
          status: 'confirmado',
        },
      });

      const revenues = transactions
        .filter(t => t.type === 'receita')
        .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

      const expenses = transactions
        .filter(t => t.type === 'despesa')
        .reduce((sum, t) => sum + parseFloat(t.amount.toString()), 0);

      // Categorizar despesas
      const expensesByCategory = new Map();
      transactions
        .filter(t => t.type === 'despesa')
        .forEach(t => {
          const current = expensesByCategory.get(t.category) || 0;
          expensesByCategory.set(t.category, current + parseFloat(t.amount.toString()));
        });

      // Categorizar receitas
      const revenuesByCategory = new Map();
      transactions
        .filter(t => t.type === 'receita')
        .forEach(t => {
          const current = revenuesByCategory.get(t.category) || 0;
          revenuesByCategory.set(t.category, current + parseFloat(t.amount.toString()));
        });

      return res.json({
        year: Number(year),
        totalRevenue: revenues,
        totalExpense: expenses,
        netProfit: revenues - expenses,
        profitMargin: revenues > 0 ? ((revenues - expenses) / revenues * 100).toFixed(2) : 0,
        revenuesByCategory: Array.from(revenuesByCategory.entries()).map(([category, amount]) => ({
          category,
          amount,
          percentage: ((amount as number) / revenues * 100).toFixed(2),
        })),
        expensesByCategory: Array.from(expensesByCategory.entries()).map(([category, amount]) => ({
          category,
          amount,
          percentage: ((amount as number) / expenses * 100).toFixed(2),
        })),
      });
    } catch (error) {
      console.error('Get profit/loss error:', error);
      return res.status(500).json({ error: 'Erro ao gerar demonstrativo de resultados' });
    }
  }
}
