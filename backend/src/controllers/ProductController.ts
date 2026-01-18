import { Request, Response } from 'express';
import Product from '../models/Product';
import { Op } from 'sequelize';

export class ProductController {
  async list(req: Request, res: Response) {
    try {
      const { search, category, active, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { description: { [Op.like]: `%${search}%` } },
          { sabor: { [Op.like]: `%${search}%` } },
        ];
      }

      if (category) {
        where.category = category;
      }

      if (active !== undefined) {
        where.active = active === 'true';
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: products, count } = await Product.findAndCountAll({
        where,
        limit: Number(limit),
        offset,
        order: [['createdAt', 'DESC']],
      });

      return res.json({
        products,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List products error:', error);
      return res.status(500).json({ error: 'Erro ao listar produtos' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      return res.json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produto' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data = req.body;

      if (req.file) {
        data.image = `/uploads/${req.file.filename}`;
      }

      const product = await Product.create(data);

      return res.status(201).json(product);
    } catch (error) {
      console.error('Create product error:', error);
      return res.status(500).json({ error: 'Erro ao criar produto' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      if (req.file) {
        data.image = `/uploads/${req.file.filename}`;
      }

      await product.update(data);

      return res.json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      await product.destroy();

      return res.json({ message: 'Produto excluído com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir produto' });
    }
  }

  async toggleActive(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      await product.update({ active: !product.active });

      return res.json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao alternar status do produto' });
    }
  }

  async listByCategory(req: Request, res: Response) {
    try {
      const { category } = req.params;

      const products = await Product.findAll({
        where: { category, active: true },
        order: [['featured', 'DESC'], ['name', 'ASC']],
      });

      return res.json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produtos por categoria' });
    }
  }

  async lowStockAlert(req: Request, res: Response) {
    try {
      const products = await Product.findAll({
        where: {
          stock: {
            [Op.lte]: Product.sequelize!.col('minStock'),
          },
          active: true,
        },
        order: [['stock', 'ASC']],
      });

      return res.json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produtos com estoque baixo' });
    }
  }
}
