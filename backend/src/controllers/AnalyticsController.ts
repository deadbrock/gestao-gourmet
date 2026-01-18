import { Request, Response } from 'express';
import { Order, Customer, Product, Transaction, OrderItem } from '../models';
import { Op, fn, col, literal } from 'sequelize';
import moment from 'moment';

export class AnalyticsController {
  async getDashboard(req: Request, res: Response) {
    try {
      const today = moment().startOf('day').toDate();
      const thisMonth = moment().startOf('month').toDate();
      const lastMonth = moment().subtract(1, 'month').startOf('month').toDate();
      const lastMonthEnd = moment().subtract(1, 'month').endOf('month').toDate();

      // Pedidos do mês
      const [ordersThisMonth, ordersLastMonth] = await Promise.all([
        Order.count({ where: { createdAt: { [Op.gte]: thisMonth } } }),
        Order.count({ where: { createdAt: { [Op.between]: [lastMonth, lastMonthEnd] } } }),
      ]);

      // Receita do mês
      const [revenueThisMonth, revenueLastMonth] = await Promise.all([
        Order.sum('total', {
          where: {
            createdAt: { [Op.gte]: thisMonth },
            paymentStatus: 'pago',
          },
        }),
        Order.sum('total', {
          where: {
            createdAt: { [Op.between]: [lastMonth, lastMonthEnd] },
            paymentStatus: 'pago',
          },
        }),
      ]);

      // Novos clientes
      const [customersThisMonth, customersLastMonth] = await Promise.all([
        Customer.count({ where: { createdAt: { [Op.gte]: thisMonth } } }),
        Customer.count({ where: { createdAt: { [Op.between]: [lastMonth, lastMonthEnd] } } }),
      ]);

      // Pedidos por status
      const ordersByStatus = await Order.findAll({
        attributes: [
          'status',
          [fn('COUNT', col('id')), 'count'],
        ],
        where: { createdAt: { [Op.gte]: thisMonth } },
        group: ['status'],
        raw: true,
      });

      // Ticket médio
      const avgTicket = revenueThisMonth && ordersThisMonth
        ? (revenueThisMonth / ordersThisMonth)
        : 0;

      const calcGrowth = (current: number, previous: number) => {
        if (previous === 0) return current > 0 ? 100 : 0;
        return ((current - previous) / previous * 100).toFixed(2);
      };

      return res.json({
        orders: {
          total: ordersThisMonth,
          growth: calcGrowth(ordersThisMonth, ordersLastMonth),
        },
        revenue: {
          total: revenueThisMonth || 0,
          growth: calcGrowth(revenueThisMonth || 0, revenueLastMonth || 0),
        },
        customers: {
          total: customersThisMonth,
          growth: calcGrowth(customersThisMonth, customersLastMonth),
        },
        avgTicket: {
          value: avgTicket,
        },
        ordersByStatus,
      });
    } catch (error) {
      console.error('Get dashboard error:', error);
      return res.status(500).json({ error: 'Erro ao buscar dados do dashboard' });
    }
  }

  async getSalesByPeriod(req: Request, res: Response) {
    try {
      const { startDate, endDate, groupBy = 'day' } = req.query;

      const where: any = { paymentStatus: 'pago' };

      if (startDate && endDate) {
        where.createdAt = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const orders = await Order.findAll({
        where,
        attributes: ['createdAt', 'total'],
        order: [['createdAt', 'ASC']],
      });

      const salesData: any[] = [];
      const groupedData = new Map();

      orders.forEach(order => {
        let key;
        const date = moment(order.createdAt);

        switch (groupBy) {
          case 'hour':
            key = date.format('YYYY-MM-DD HH:00');
            break;
          case 'day':
            key = date.format('YYYY-MM-DD');
            break;
          case 'week':
            key = date.format('YYYY-[W]WW');
            break;
          case 'month':
            key = date.format('YYYY-MM');
            break;
          case 'year':
            key = date.format('YYYY');
            break;
          default:
            key = date.format('YYYY-MM-DD');
        }

        const current = groupedData.get(key) || { total: 0, count: 0 };
        current.total += parseFloat(order.total.toString());
        current.count += 1;
        groupedData.set(key, current);
      });

      groupedData.forEach((value, key) => {
        salesData.push({
          period: key,
          total: value.total,
          count: value.count,
          average: value.total / value.count,
        });
      });

      return res.json(salesData);
    } catch (error) {
      console.error('Get sales by period error:', error);
      return res.status(500).json({ error: 'Erro ao buscar vendas por período' });
    }
  }

  async getSalesByProduct(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      let dateFilter = '';
      if (startDate && endDate) {
        dateFilter = `AND o.created_at BETWEEN '${startDate}' AND '${endDate}'`;
      }

      const result = await OrderItem.sequelize?.query(`
        SELECT 
          oi.product_id as productId,
          oi.name,
          SUM(oi.quantity) as totalQuantity,
          SUM(oi.subtotal) as totalRevenue,
          COUNT(DISTINCT oi.order_id) as orderCount
        FROM order_items oi
        INNER JOIN orders o ON oi.order_id = o.id
        WHERE oi.product_id IS NOT NULL
          ${dateFilter}
        GROUP BY oi.product_id, oi.name
        ORDER BY totalRevenue DESC
      `, { type: 'SELECT' });

      return res.json(result || []);
    } catch (error) {
      console.error('Get sales by product error:', error);
      return res.status(500).json({ error: 'Erro ao buscar vendas por produto' });
    }
  }

  async getSalesByCategory(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      let dateFilter = '';
      if (startDate && endDate) {
        dateFilter = `AND o.created_at BETWEEN '${startDate}' AND '${endDate}'`;
      }

      const result = await OrderItem.sequelize?.query(`
        SELECT 
          COALESCE(p.category, 'Sem Categoria') as category,
          SUM(oi.quantity) as quantity,
          SUM(oi.subtotal) as total
        FROM order_items oi
        INNER JOIN orders o ON oi.order_id = o.id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE oi.product_id IS NOT NULL
          ${dateFilter}
        GROUP BY p.category
        ORDER BY total DESC
      `, { type: 'SELECT' });

      return res.json(result || []);
    } catch (error) {
      console.error('Get sales by category error:', error);
      return res.status(500).json({ error: 'Erro ao buscar vendas por categoria' });
    }
  }

  async getCustomerGrowth(req: Request, res: Response) {
    try {
      const { months = 12 } = req.query;

      const startDate = moment().subtract(Number(months), 'months').startOf('month').toDate();

      const customers = await Customer.findAll({
        where: {
          createdAt: { [Op.gte]: startDate },
        },
        attributes: ['createdAt'],
        order: [['createdAt', 'ASC']],
      });

      const growthData: any[] = [];
      let accumulated = await Customer.count({
        where: { createdAt: { [Op.lt]: startDate } },
      });

      for (let i = Number(months) - 1; i >= 0; i--) {
        const month = moment().subtract(i, 'months');
        const monthStart = month.startOf('month').toDate();
        const monthEnd = month.endOf('month').toDate();

        const newCustomers = customers.filter(c => {
          const date = new Date(c.createdAt);
          return date >= monthStart && date <= monthEnd;
        }).length;

        accumulated += newCustomers;

        growthData.push({
          month: month.format('MMMM/YYYY'),
          newCustomers,
          total: accumulated,
        });
      }

      return res.json(growthData);
    } catch (error) {
      console.error('Get customer growth error:', error);
      return res.status(500).json({ error: 'Erro ao buscar crescimento de clientes' });
    }
  }

  async getRevenueTrends(req: Request, res: Response) {
    try {
      const { months = 12 } = req.query;

      const startDate = moment().subtract(Number(months), 'months').startOf('month').toDate();

      const orders = await Order.findAll({
        where: {
          createdAt: { [Op.gte]: startDate },
          paymentStatus: 'pago',
        },
        attributes: ['createdAt', 'total'],
        order: [['createdAt', 'ASC']],
      });

      const trends: any[] = [];

      for (let i = Number(months) - 1; i >= 0; i--) {
        const month = moment().subtract(i, 'months');
        const monthStart = month.startOf('month').toDate();
        const monthEnd = month.endOf('month').toDate();

        const monthOrders = orders.filter(o => {
          const date = new Date(o.createdAt);
          return date >= monthStart && date <= monthEnd;
        });

        const revenue = monthOrders.reduce((sum, o) => sum + parseFloat(o.total.toString()), 0);

        trends.push({
          month: month.format('MMMM/YYYY'),
          monthNumber: month.month() + 1,
          year: month.year(),
          revenue,
          orderCount: monthOrders.length,
          avgTicket: monthOrders.length > 0 ? revenue / monthOrders.length : 0,
        });
      }

      return res.json(trends);
    } catch (error) {
      console.error('Get revenue trends error:', error);
      return res.status(500).json({ error: 'Erro ao buscar tendências de receita' });
    }
  }

  async getLowSalesPeriods(req: Request, res: Response) {
    try {
      const { months = 12, threshold = 0.5 } = req.query;

      const startDate = moment().subtract(Number(months), 'months').startOf('month').toDate();

      const orders = await Order.findAll({
        where: {
          createdAt: { [Op.gte]: startDate },
          paymentStatus: 'pago',
        },
        attributes: ['createdAt', 'total'],
      });

      const monthlyData: any[] = [];

      for (let i = Number(months) - 1; i >= 0; i--) {
        const month = moment().subtract(i, 'months');
        const monthStart = month.startOf('month').toDate();
        const monthEnd = month.endOf('month').toDate();

        const monthOrders = orders.filter(o => {
          const date = new Date(o.createdAt);
          return date >= monthStart && date <= monthEnd;
        });

        const revenue = monthOrders.reduce((sum, o) => sum + parseFloat(o.total.toString()), 0);

        monthlyData.push({
          month: month.format('MMMM/YYYY'),
          revenue,
          orderCount: monthOrders.length,
        });
      }

      // Calcular média
      const avgRevenue = monthlyData.reduce((sum, m) => sum + m.revenue, 0) / monthlyData.length;

      // Identificar meses com vendas abaixo do limiar
      const lowSalesPeriods = monthlyData.filter(m => m.revenue < avgRevenue * Number(threshold));

      return res.json({
        avgRevenue,
        threshold: avgRevenue * Number(threshold),
        lowSalesPeriods,
        allPeriods: monthlyData,
      });
    } catch (error) {
      console.error('Get low sales periods error:', error);
      return res.status(500).json({ error: 'Erro ao buscar períodos de baixa venda' });
    }
  }

  async getTopProducts(req: Request, res: Response) {
    try {
      const { limit = 10 } = req.query;

      // Query simplificada para evitar problemas com JOINs
      const result = await OrderItem.sequelize?.query(`
        SELECT 
          oi.product_id as productId,
          oi.name,
          SUM(oi.quantity) as totalQuantity,
          SUM(oi.subtotal) as totalRevenue,
          COUNT(DISTINCT oi.order_id) as orderCount
        FROM order_items oi
        INNER JOIN orders o ON oi.order_id = o.id
        WHERE oi.product_id IS NOT NULL
          AND o.payment_status = 'pago'
        GROUP BY oi.product_id, oi.name
        ORDER BY totalRevenue DESC
        LIMIT ${Number(limit)}
      `, { type: 'SELECT' });

      return res.json(result || []);
    } catch (error) {
      console.error('Get top products error:', error);
      return res.status(500).json({ error: 'Erro ao buscar produtos mais vendidos' });
    }
  }

  async getPerformanceMetrics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      const where: any = {};

      if (startDate && endDate) {
        where.createdAt = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const [
        totalOrders,
        paidOrders,
        canceledOrders,
        totalCustomers,
        totalRevenue,
        totalExpenses,
      ] = await Promise.all([
        Order.count({ where }),
        Order.count({ where: { ...where, paymentStatus: 'pago' } }),
        Order.count({ where: { ...where, status: 'cancelado' } }),
        Customer.count({ where: { active: true } }),
        Transaction.sum('amount', { where: { type: 'receita', status: 'confirmado' } }),
        Transaction.sum('amount', { where: { type: 'despesa', status: 'confirmado' } }),
      ]);

      const conversionRate = totalOrders > 0 ? (paidOrders / totalOrders * 100).toFixed(2) : 0;
      const cancelRate = totalOrders > 0 ? (canceledOrders / totalOrders * 100).toFixed(2) : 0;
      const avgOrderValue = paidOrders > 0 ? (totalRevenue || 0) / paidOrders : 0;

      return res.json({
        totalOrders,
        paidOrders,
        canceledOrders,
        totalCustomers,
        totalRevenue: totalRevenue || 0,
        totalExpenses: totalExpenses || 0,
        netProfit: (totalRevenue || 0) - (totalExpenses || 0),
        conversionRate,
        cancelRate,
        avgOrderValue,
      });
    } catch (error) {
      console.error('Get performance metrics error:', error);
      return res.status(500).json({ error: 'Erro ao buscar métricas de desempenho' });
    }
  }
}
