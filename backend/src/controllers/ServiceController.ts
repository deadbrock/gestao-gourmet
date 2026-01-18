import { Request, Response } from 'express';
import Service from '../models/Service';
import { Op } from 'sequelize';

export class ServiceController {
  async list(req: Request, res: Response) {
    try {
      const { search, type, active, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { description: { [Op.like]: `%${search}%` } },
        ];
      }

      if (type) {
        where.type = type;
      }

      if (active !== undefined) {
        where.active = active === 'true';
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: services, count } = await Service.findAndCountAll({
        where,
        limit: Number(limit),
        offset,
        order: [['createdAt', 'DESC']],
      });

      return res.json({
        services,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List services error:', error);
      return res.status(500).json({ error: 'Erro ao listar serviços' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const service = await Service.findByPk(id);

      if (!service) {
        return res.status(404).json({ error: 'Serviço não encontrado' });
      }

      return res.json(service);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar serviço' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data = req.body;

      if (req.file) {
        data.image = `/uploads/${req.file.filename}`;
      }

      const service = await Service.create(data);

      return res.status(201).json(service);
    } catch (error) {
      console.error('Create service error:', error);
      return res.status(500).json({ error: 'Erro ao criar serviço' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const service = await Service.findByPk(id);

      if (!service) {
        return res.status(404).json({ error: 'Serviço não encontrado' });
      }

      if (req.file) {
        data.image = `/uploads/${req.file.filename}`;
      }

      await service.update(data);

      return res.json(service);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar serviço' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const service = await Service.findByPk(id);

      if (!service) {
        return res.status(404).json({ error: 'Serviço não encontrado' });
      }

      await service.destroy();

      return res.json({ message: 'Serviço excluído com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir serviço' });
    }
  }

  async toggleActive(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const service = await Service.findByPk(id);

      if (!service) {
        return res.status(404).json({ error: 'Serviço não encontrado' });
      }

      await service.update({ active: !service.active });

      return res.json(service);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao alternar status do serviço' });
    }
  }

  async listByType(req: Request, res: Response) {
    try {
      const { type } = req.params;

      const services = await Service.findAll({
        where: { type, active: true },
        order: [['featured', 'DESC'], ['name', 'ASC']],
      });

      return res.json(services);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar serviços por tipo' });
    }
  }
}
