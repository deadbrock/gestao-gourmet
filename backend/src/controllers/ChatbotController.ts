import { Request, Response } from 'express';
import { Order, OrderItem, Customer, Product, Service } from '../models';
import { Op } from 'sequelize';

export class ChatbotController {
  async webhook(req: Request, res: Response) {
    try {
      const { event, data } = req.body;

      console.log('Webhook recebido:', { event, data });

      // Processar eventos do chatbot
      switch (event) {
        case 'order_created':
          // Notificar sistema sobre novo pedido
          break;
        case 'order_updated':
          // Atualizar status do pedido
          break;
        case 'customer_message':
          // Processar mensagem do cliente
          break;
        default:
          console.log('Evento desconhecido:', event);
      }

      return res.json({ success: true });
    } catch (error) {
      console.error('Webhook error:', error);
      return res.status(500).json({ error: 'Erro ao processar webhook' });
    }
  }

  async createOrder(req: Request, res: Response) {
    try {
      const {
        customerId,
        customerData,
        items,
        type,
        deliveryAddress,
        deliveryDate,
        eventDate,
        eventLocation,
        notes,
        chatbotId,
      } = req.body;

      let customer;

      if (customerId) {
        customer = await Customer.findByPk(customerId);
      } else if (customerData) {
        // Buscar ou criar cliente
        const [foundCustomer] = await Customer.findOrCreate({
          where: { phone: customerData.phone },
          defaults: {
            ...customerData,
            source: 'chatbot',
          },
        });
        customer = foundCustomer;
      }

      if (!customer) {
        return res.status(400).json({ error: 'Cliente não encontrado' });
      }

      // Calcular valores
      let subtotal = 0;
      const orderItems = [];

      for (const item of items) {
        const itemSubtotal = parseFloat(item.unitPrice) * parseFloat(item.quantity);
        subtotal += itemSubtotal;

        orderItems.push({
          ...item,
          subtotal: itemSubtotal,
        });
      }

      const deliveryFee = req.body.deliveryFee || 0;
      const discount = req.body.discount || 0;
      const total = subtotal + deliveryFee - discount;

      // Gerar número do pedido
      const orderNumber = `PED${Date.now()}`;

      // Criar pedido
      const order = await Order.create({
        customerId: customer.id,
        orderNumber,
        type,
        status: 'pendente',
        paymentStatus: 'pendente',
        subtotal,
        discount,
        deliveryFee,
        total,
        deliveryAddress,
        deliveryDate,
        eventDate,
        eventLocation,
        notes,
        chatbotSource: true,
        chatbotId,
      });

      // Criar itens do pedido
      for (const item of orderItems) {
        await OrderItem.create({
          orderId: order.id,
          ...item,
        });
      }

      // Atualizar estatísticas do cliente
      await customer.update({
        totalOrders: customer.totalOrders + 1,
        totalSpent: parseFloat(customer.totalSpent.toString()) + total,
        lastOrderDate: new Date(),
      });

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

  async getOrderStatus(req: Request, res: Response) {
    try {
      const { chatbotId } = req.params;

      const order = await Order.findOne({
        where: { chatbotId },
        include: [
          { association: 'items' },
          { association: 'customer' },
        ],
      });

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      return res.json(order);
    } catch (error) {
      console.error('Get order error:', error);
      return res.status(500).json({ error: 'Erro ao buscar pedido' });
    }
  }

  async getProducts(req: Request, res: Response) {
    try {
      const { category, active = true } = req.query;

      const where: any = { active };

      if (category) {
        where.category = category;
      }

      const products = await Product.findAll({
        where,
        order: [['featured', 'DESC'], ['name', 'ASC']],
      });

      return res.json(products);
    } catch (error) {
      console.error('Get products error:', error);
      return res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
  }

  async getServices(req: Request, res: Response) {
    try {
      const { type, active = true } = req.query;

      const where: any = { active };

      if (type) {
        where.type = type;
      }

      const services = await Service.findAll({
        where,
        order: [['featured', 'DESC'], ['name', 'ASC']],
      });

      return res.json(services);
    } catch (error) {
      console.error('Get services error:', error);
      return res.status(500).json({ error: 'Erro ao buscar serviços' });
    }
  }

  async createCustomer(req: Request, res: Response) {
    try {
      const customerData = req.body;

      const [customer, created] = await Customer.findOrCreate({
        where: { phone: customerData.phone },
        defaults: {
          ...customerData,
          source: 'chatbot',
        },
      });

      return res.status(created ? 201 : 200).json(customer);
    } catch (error) {
      console.error('Create customer error:', error);
      return res.status(500).json({ error: 'Erro ao criar cliente' });
    }
  }

  async getCustomer(req: Request, res: Response) {
    try {
      const { phone } = req.params;

      const customer = await Customer.findOne({
        where: { phone },
        include: [
          {
            association: 'orders',
            limit: 10,
            order: [['createdAt', 'DESC']],
          },
        ],
      });

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      return res.json(customer);
    } catch (error) {
      console.error('Get customer error:', error);
      return res.status(500).json({ error: 'Erro ao buscar cliente' });
    }
  }
}
