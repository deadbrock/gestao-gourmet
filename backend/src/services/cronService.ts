import cron from 'node-cron';
import { Goal, Campaign } from '../models';
import { Op } from 'sequelize';

export const setupCronJobs = () => {
  // Atualizar status de metas diariamente às 00:00
  cron.schedule('0 0 * * *', async () => {
    try {
      console.log('Atualizando status de metas...');

      const now = new Date();

      // Marcar metas como atrasadas
      await Goal.update(
        { status: 'atrasada' },
        {
          where: {
            endDate: { [Op.lt]: now },
            status: 'ativa',
            currentValue: { [Op.lt]: Goal.sequelize!.col('targetValue') },
          },
        }
      );

      // Marcar metas como concluídas
      await Goal.update(
        { status: 'concluida' },
        {
          where: {
            currentValue: { [Op.gte]: Goal.sequelize!.col('targetValue') },
            status: { [Op.in]: ['ativa', 'atrasada'] },
          },
        }
      );

      console.log('Status de metas atualizado com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar status de metas:', error);
    }
  });

  // Atualizar status de campanhas diariamente às 00:00
  cron.schedule('0 0 * * *', async () => {
    try {
      console.log('Atualizando status de campanhas...');

      const now = new Date();

      // Marcar campanhas agendadas como ativas
      await Campaign.update(
        { status: 'ativa' },
        {
          where: {
            startDate: { [Op.lte]: now },
            status: 'agendada',
          },
        }
      );

      // Marcar campanhas ativas como concluídas
      await Campaign.update(
        { status: 'concluida' },
        {
          where: {
            endDate: { [Op.lt]: now },
            status: 'ativa',
          },
        }
      );

      console.log('Status de campanhas atualizado com sucesso');
    } catch (error) {
      console.error('Erro ao atualizar status de campanhas:', error);
    }
  });

  console.log('Cron jobs configurados');
};
