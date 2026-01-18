import { Request, Response } from 'express';
import Customer from '../models/Customer';
import { Op } from 'sequelize';

export class CustomerController {
  async list(req: Request, res: Response) {
    try {
      const { search, source, active, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { phone: { [Op.like]: `%${search}%` } },
        ];
      }

      if (source) {
        where.source = source;
      }

      if (active !== undefined) {
        where.active = active === 'true';
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: customers, count } = await Customer.findAndCountAll({
        where,
        limit: Number(limit),
        offset,
        order: [['createdAt', 'DESC']],
      });

      return res.json({
        customers,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List customers error:', error);
      return res.status(500).json({ error: 'Erro ao listar clientes' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const customer = await Customer.findByPk(id, {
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
      return res.status(500).json({ error: 'Erro ao buscar cliente' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data = req.body;

      const customer = await Customer.create(data);

      return res.status(201).json(customer);
    } catch (error) {
      console.error('Create customer error:', error);
      return res.status(500).json({ error: 'Erro ao criar cliente' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const customer = await Customer.findByPk(id);

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      await customer.update(data);

      return res.json(customer);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar cliente' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const customer = await Customer.findByPk(id);

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      await customer.destroy();

      return res.json({ message: 'Cliente excluído com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir cliente' });
    }
  }

  async getByPhone(req: Request, res: Response) {
    try {
      const { phone } = req.params;

      const customer = await Customer.findOne({
        where: { phone },
        include: [
          {
            association: 'orders',
            limit: 5,
            order: [['createdAt', 'DESC']],
          },
        ],
      });

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      return res.json(customer);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar cliente' });
    }
  }

  async topSpenders(req: Request, res: Response) {
    try {
      const { limit = 10 } = req.query;

      const customers = await Customer.findAll({
        where: { active: true },
        order: [['totalSpent', 'DESC']],
        limit: Number(limit),
      });

      return res.json(customers);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar top clientes' });
    }
  }
}
