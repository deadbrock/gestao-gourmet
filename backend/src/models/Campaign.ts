import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';

interface CampaignAttributes {
  id: number;
  name: string;
  description?: string;
  type: 'facebook' | 'instagram' | 'google' | 'whatsapp' | 'email' | 'sms' | 'multipla';
  status: 'rascunho' | 'agendada' | 'ativa' | 'pausada' | 'concluida' | 'cancelada';
  objective: 'awareness' | 'engagement' | 'leads' | 'sales' | 'traffic';
  budget: number;
  spent: number;
  startDate: Date;
  endDate?: Date;
  targetAudience?: string;
  impressions: number;
  clicks: number;
  conversions: number;
  reach: number;
  ctr: number;
  cpc: number;
  roi: number;
  content?: string;
  mediaUrl?: string;
  landingUrl?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CampaignCreationAttributes extends Optional<CampaignAttributes, 'id' | 'description' | 'endDate' | 'targetAudience' | 'spent' | 'impressions' | 'clicks' | 'conversions' | 'reach' | 'ctr' | 'cpc' | 'roi' | 'content' | 'mediaUrl' | 'landingUrl' | 'notes'> {}

class Campaign extends Model<CampaignAttributes, CampaignCreationAttributes> implements CampaignAttributes {
  public id!: number;
  public name!: string;
  public description?: string;
  public type!: 'facebook' | 'instagram' | 'google' | 'whatsapp' | 'email' | 'sms' | 'multipla';
  public status!: 'rascunho' | 'agendada' | 'ativa' | 'pausada' | 'concluida' | 'cancelada';
  public objective!: 'awareness' | 'engagement' | 'leads' | 'sales' | 'traffic';
  public budget!: number;
  public spent!: number;
  public startDate!: Date;
  public endDate?: Date;
  public targetAudience?: string;
  public impressions!: number;
  public clicks!: number;
  public conversions!: number;
  public reach!: number;
  public ctr!: number;
  public cpc!: number;
  public roi!: number;
  public content?: string;
  public mediaUrl?: string;
  public landingUrl?: string;
  public notes?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Campaign.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('facebook', 'instagram', 'google', 'whatsapp', 'email', 'sms', 'multipla'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('rascunho', 'agendada', 'ativa', 'pausada', 'concluida', 'cancelada'),
      defaultValue: 'rascunho',
    },
    objective: {
      type: DataTypes.ENUM('awareness', 'engagement', 'leads', 'sales', 'traffic'),
      allowNull: false,
    },
    budget: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    spent: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    targetAudience: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    impressions: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    clicks: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    conversions: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    reach: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    ctr: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
      comment: 'Click Through Rate (%)',
    },
    cpc: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
      comment: 'Cost Per Click',
    },
    roi: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
      comment: 'Return On Investment (%)',
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    mediaUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    landingUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'campaigns',
  }
);

export default Campaign;
