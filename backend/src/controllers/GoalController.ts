import { Request, Response } from 'express';
import Goal from '../models/Goal';
import { Op } from 'sequelize';

export class GoalController {
  async list(req: Request, res: Response) {
    try {
      const { type, status, priority, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (type) {
        where.type = type;
      }

      if (status) {
        where.status = status;
      }

      if (priority) {
        where.priority = priority;
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: goals, count } = await Goal.findAndCountAll({
        where,
        limit: Number(limit),
        offset,
        order: [
          ['priority', 'DESC'],
          ['endDate', 'ASC'],
        ],
      });

      // Calcular progresso para cada meta
      const goalsWithProgress = goals.map(goal => {
        const progress = (parseFloat(goal.currentValue.toString()) / parseFloat(goal.targetValue.toString())) * 100;
        return {
          ...goal.toJSON(),
          progress: Math.min(progress, 100).toFixed(2),
        };
      });

      return res.json({
        goals: goalsWithProgress,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List goals error:', error);
      return res.status(500).json({ error: 'Erro ao listar metas' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const goal = await Goal.findByPk(id);

      if (!goal) {
        return res.status(404).json({ error: 'Meta não encontrada' });
      }

      const progress = (parseFloat(goal.currentValue.toString()) / parseFloat(goal.targetValue.toString())) * 100;

      return res.json({
        ...goal.toJSON(),
        progress: Math.min(progress, 100).toFixed(2),
      });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar meta' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data = req.body;

      const goal = await Goal.create(data);

      return res.status(201).json(goal);
    } catch (error) {
      console.error('Create goal error:', error);
      return res.status(500).json({ error: 'Erro ao criar meta' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const goal = await Goal.findByPk(id);

      if (!goal) {
        return res.status(404).json({ error: 'Meta não encontrada' });
      }

      await goal.update(data);

      // Verificar se a meta foi concluída
      if (parseFloat(goal.currentValue.toString()) >= parseFloat(goal.targetValue.toString())) {
        await goal.update({ status: 'concluida' });
      }

      // Verificar se a meta está atrasada
      if (new Date(goal.endDate) < new Date() && goal.status === 'ativa') {
        await goal.update({ status: 'atrasada' });
      }

      return res.json(goal);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar meta' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const goal = await Goal.findByPk(id);

      if (!goal) {
        return res.status(404).json({ error: 'Meta não encontrada' });
      }

      await goal.destroy();

      return res.json({ message: 'Meta excluída com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir meta' });
    }
  }

  async listByStatus(req: Request, res: Response) {
    try {
      const { status } = req.params;

      const goals = await Goal.findAll({
        where: { status },
        order: [['endDate', 'ASC']],
      });

      const goalsWithProgress = goals.map(goal => {
        const progress = (parseFloat(goal.currentValue.toString()) / parseFloat(goal.targetValue.toString())) * 100;
        return {
          ...goal.toJSON(),
          progress: Math.min(progress, 100).toFixed(2),
        };
      });

      return res.json(goalsWithProgress);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar metas por status' });
    }
  }

  async listByType(req: Request, res: Response) {
    try {
      const { type } = req.params;

      const goals = await Goal.findAll({
        where: { type },
        order: [['endDate', 'ASC']],
      });

      const goalsWithProgress = goals.map(goal => {
        const progress = (parseFloat(goal.currentValue.toString()) / parseFloat(goal.targetValue.toString())) * 100;
        return {
          ...goal.toJSON(),
          progress: Math.min(progress, 100).toFixed(2),
        };
      });

      return res.json(goalsWithProgress);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar metas por tipo' });
    }
  }

  async updateProgress(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { currentValue } = req.body;

      const goal = await Goal.findByPk(id);

      if (!goal) {
        return res.status(404).json({ error: 'Meta não encontrada' });
      }

      await goal.update({ currentValue });

      // Verificar se a meta foi concluída
      if (parseFloat(currentValue) >= parseFloat(goal.targetValue.toString())) {
        await goal.update({ status: 'concluida' });
      }

      const progress = (parseFloat(currentValue) / parseFloat(goal.targetValue.toString())) * 100;

      return res.json({
        ...goal.toJSON(),
        progress: Math.min(progress, 100).toFixed(2),
      });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar progresso da meta' });
    }
  }
}
