import { Request, Response } from 'express';
import Campaign from '../models/Campaign';
import { Op } from 'sequelize';

export class CampaignController {
  async list(req: Request, res: Response) {
    try {
      const { type, status, objective, page = 1, limit = 20 } = req.query;

      const where: any = {};

      if (type) {
        where.type = type;
      }

      if (status) {
        where.status = status;
      }

      if (objective) {
        where.objective = objective;
      }

      const offset = (Number(page) - 1) * Number(limit);

      const { rows: campaigns, count } = await Campaign.findAndCountAll({
        where,
        limit: Number(limit),
        offset,
        order: [['startDate', 'DESC']],
      });

      return res.json({
        campaigns,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(count / Number(limit)),
        },
      });
    } catch (error) {
      console.error('List campaigns error:', error);
      return res.status(500).json({ error: 'Erro ao listar campanhas' });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const campaign = await Campaign.findByPk(id);

      if (!campaign) {
        return res.status(404).json({ error: 'Campanha não encontrada' });
      }

      return res.json(campaign);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar campanha' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const data = req.body;

      if (req.file) {
        data.mediaUrl = `/uploads/${req.file.filename}`;
      }

      const campaign = await Campaign.create(data);

      return res.status(201).json(campaign);
    } catch (error) {
      console.error('Create campaign error:', error);
      return res.status(500).json({ error: 'Erro ao criar campanha' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      const campaign = await Campaign.findByPk(id);

      if (!campaign) {
        return res.status(404).json({ error: 'Campanha não encontrada' });
      }

      if (req.file) {
        data.mediaUrl = `/uploads/${req.file.filename}`;
      }

      await campaign.update(data);

      return res.json(campaign);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar campanha' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const campaign = await Campaign.findByPk(id);

      if (!campaign) {
        return res.status(404).json({ error: 'Campanha não encontrada' });
      }

      await campaign.destroy();

      return res.json({ message: 'Campanha excluída com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir campanha' });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const campaign = await Campaign.findByPk(id);

      if (!campaign) {
        return res.status(404).json({ error: 'Campanha não encontrada' });
      }

      await campaign.update({ status });

      return res.json(campaign);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar status da campanha' });
    }
  }

  async updateMetrics(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { impressions, clicks, conversions, reach, spent } = req.body;

      const campaign = await Campaign.findByPk(id);

      if (!campaign) {
        return res.status(404).json({ error: 'Campanha não encontrada' });
      }

      // Calcular métricas
      const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
      const cpc = clicks > 0 ? spent / clicks : 0;
      
      // Calcular ROI (assumindo que conversions geram receita)
      const estimatedRevenue = conversions * 50; // Valor médio por conversão (configurável)
      const roi = spent > 0 ? ((estimatedRevenue - spent) / spent) * 100 : 0;

      await campaign.update({
        impressions,
        clicks,
        conversions,
        reach,
        spent,
        ctr: parseFloat(ctr.toFixed(2)),
        cpc: parseFloat(cpc.toFixed(2)),
        roi: parseFloat(roi.toFixed(2)),
      });

      return res.json(campaign);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar métricas da campanha' });
    }
  }

  async getPerformanceSummary(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;

      const where: any = { status: { [Op.in]: ['ativa', 'concluida'] } };

      if (startDate && endDate) {
        where.startDate = {
          [Op.between]: [new Date(startDate as string), new Date(endDate as string)],
        };
      }

      const campaigns = await Campaign.findAll({ where });

      const summary = {
        totalCampaigns: campaigns.length,
        totalBudget: campaigns.reduce((sum, c) => sum + parseFloat(c.budget.toString()), 0),
        totalSpent: campaigns.reduce((sum, c) => sum + parseFloat(c.spent.toString()), 0),
        totalImpressions: campaigns.reduce((sum, c) => sum + c.impressions, 0),
        totalClicks: campaigns.reduce((sum, c) => sum + c.clicks, 0),
        totalConversions: campaigns.reduce((sum, c) => sum + c.conversions, 0),
        totalReach: campaigns.reduce((sum, c) => sum + c.reach, 0),
        avgCtr: 0,
        avgCpc: 0,
        avgRoi: 0,
      };

      if (campaigns.length > 0) {
        summary.avgCtr = campaigns.reduce((sum, c) => sum + parseFloat(c.ctr.toString()), 0) / campaigns.length;
        summary.avgCpc = campaigns.reduce((sum, c) => sum + parseFloat(c.cpc.toString()), 0) / campaigns.length;
        summary.avgRoi = campaigns.reduce((sum, c) => sum + parseFloat(c.roi.toString()), 0) / campaigns.length;
      }

      // Agrupar por tipo
      const byType = campaigns.reduce((acc: any, c) => {
        if (!acc[c.type]) {
          acc[c.type] = {
            count: 0,
            spent: 0,
            conversions: 0,
          };
        }
        acc[c.type].count += 1;
        acc[c.type].spent += parseFloat(c.spent.toString());
        acc[c.type].conversions += c.conversions;
        return acc;
      }, {});

      // Agrupar por objetivo
      const byObjective = campaigns.reduce((acc: any, c) => {
        if (!acc[c.objective]) {
          acc[c.objective] = {
            count: 0,
            spent: 0,
            conversions: 0,
          };
        }
        acc[c.objective].count += 1;
        acc[c.objective].spent += parseFloat(c.spent.toString());
        acc[c.objective].conversions += c.conversions;
        return acc;
      }, {});

      return res.json({
        summary,
        byType,
        byObjective,
      });
    } catch (error) {
      console.error('Get campaign performance summary error:', error);
      return res.status(500).json({ error: 'Erro ao buscar resumo de desempenho das campanhas' });
    }
  }
}
