import { Request, Response } from 'express';
import { Order, OrderItem, Customer, Product, Service, Transaction } from '../models';
import { Op } from 'sequelize';

export class OrderController {
  async list(req: Request, res: Response) {
    try {
      const { search, status, type, startDate, endDate, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (status) {
        where.status = status;
      }

      if (type) {
        where.type = type;
      }

      if (startDate && endDate) {
        where.createdAt = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: orders, count } = await Order.findAndCountAll({
        where,
        include: [
          { association: 'customer' },
          { association: 'user' },
          { association: 'items' },
        ],
        limit: Number(limit),
        offset,
        order: [['createdAt', 'DESC']],
      });

      return res.json({
        orders,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List orders error:', error);
      return res.status(500).json({ error: 'Erro ao listar pedidos' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const order = await Order.findByPk(id, {
        include: [
          { association: 'customer' },
          { association: 'user' },
          { association: 'items' },
        ],
      });

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      return res.json(order);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar pedido' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const { customerId, items, ...orderData } = req.body;
      const userId = req.userId;

      // Calcular valores
      let subtotal = 0;
      const orderItems = [];

      for (const item of items) {
        const itemSubtotal = parseFloat(item.unitPrice) * parseFloat(item.quantity);
        subtotal += itemSubtotal;
        orderItems.push({ ...item, subtotal: itemSubtotal });
      }

      const deliveryFee = orderData.deliveryFee || 0;
      const discount = orderData.discount || 0;
      const total = subtotal + deliveryFee - discount;

      // Gerar número do pedido
      const orderNumber = `PED${Date.now()}`;

      // Criar pedido
      const order = await Order.create({
        customerId,
        userId,
        orderNumber,
        ...orderData,
        subtotal,
        discount,
        deliveryFee,
        total,
        chatbotSource: false,
      });

      // Criar itens do pedido
      for (const item of orderItems) {
        await OrderItem.create({
          orderId: order.id,
          ...item,
        });

        // Atualizar estoque se for produto
        if (item.productId) {
          const product = await Product.findByPk(item.productId);
          if (product && product.stock !== null) {
            await product.update({
              stock: product.stock - item.quantity,
            });
          }
        }
      }

      // Atualizar estatísticas do cliente
      const customer = await Customer.findByPk(customerId);
      if (customer) {
        await customer.update({
          totalOrders: customer.totalOrders + 1,
          totalSpent: parseFloat(customer.totalSpent.toString()) + total,
          lastOrderDate: new Date(),
        });
      }

      // Criar transação de receita
      if (orderData.paymentStatus === 'pago') {
        await Transaction.create({
          type: 'receita',
          category: 'Vendas',
          subcategory: orderData.type,
          description: `Pedido ${orderNumber}`,
          amount: total,
          date: new Date(),
          paymentMethod: orderData.paymentMethod,
          status: 'confirmado',
          orderId: order.id,
          userId,
        });
      }

      // Buscar pedido completo
      const fullOrder = await Order.findByPk(order.id, {
        include: [
          { association: 'items' },
          { association: 'customer' },
        ],
      });

      return res.status(201).json(fullOrder);
    } catch (error) {
      console.error('Create order error:', error);
      return res.status(500).json({ error: 'Erro ao criar pedido' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const order = await Order.findByPk(id);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      await order.update(data);

      const updatedOrder = await Order.findByPk(id, {
        include: [
          { association: 'items' },
          { association: 'customer' },
        ],
      });

      return res.json(updatedOrder);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar pedido' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const order = await Order.findByPk(id);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      await order.destroy();

      return res.json({ message: 'Pedido excluído com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir pedido' });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const order = await Order.findByPk(id);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      await order.update({ status });

      return res.json(order);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar status do pedido' });
    }
  }

  async updatePayment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { paymentStatus, paymentMethod } = req.body;

      const order = await Order.findByPk(id);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      await order.update({ paymentStatus, paymentMethod });

      // Se o pagamento foi confirmado, criar transação de receita
      if (paymentStatus === 'pago' && order.paymentStatus !== 'pago') {
        await Transaction.create({
          type: 'receita',
          category: 'Vendas',
          subcategory: order.type,
          description: `Pedido ${order.orderNumber}`,
          amount: parseFloat(order.total.toString()),
          date: new Date(),
          paymentMethod,
          status: 'confirmado',
          orderId: order.id,
          userId: req.userId,
        });
      }

      return res.json(order);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar pagamento do pedido' });
    }
  }

  async listByCustomer(req: Request, res: Response) {
    try {
      const { customerId } = req.params;

      const orders = await Order.findAll({
        where: { customerId },
        include: [{ association: 'items' }],
        order: [['createdAt', 'DESC']],
      });

      return res.json(orders);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar pedidos do cliente' });
    }
  }

  async listByStatus(req: Request, res: Response) {
    try {
      const { status } = req.params;

      const orders = await Order.findAll({
        where: { status },
        include: [
          { association: 'customer' },
          { association: 'items' },
        ],
        order: [['createdAt', 'DESC']],
      });

      return res.json(orders);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar pedidos por status' });
    }
  }
}
