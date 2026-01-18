import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';

interface GoalAttributes {
  id: number;
  type: 'financeira' | 'vendas' | 'clientes' | 'produtos' | 'personalizada';
  name: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: 'reais' | 'quantidade' | 'percentual';
  startDate: Date;
  endDate: Date;
  status: 'ativa' | 'concluida' | 'cancelada' | 'atrasada';
  priority: 'baixa' | 'media' | 'alta' | 'critica';
  category?: string;
  responsible?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface GoalCreationAttributes extends Optional<GoalAttributes, 'id' | 'description' | 'currentValue' | 'status' | 'priority' | 'category' | 'responsible'> {}

class Goal extends Model<GoalAttributes, GoalCreationAttributes> implements GoalAttributes {
  public id!: number;
  public type!: 'financeira' | 'vendas' | 'clientes' | 'produtos' | 'personalizada';
  public name!: string;
  public description?: string;
  public targetValue!: number;
  public currentValue!: number;
  public unit!: 'reais' | 'quantidade' | 'percentual';
  public startDate!: Date;
  public endDate!: Date;
  public status!: 'ativa' | 'concluida' | 'cancelada' | 'atrasada';
  public priority!: 'baixa' | 'media' | 'alta' | 'critica';
  public category?: string;
  public responsible?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Goal.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    type: {
      type: DataTypes.ENUM('financeira', 'vendas', 'clientes', 'produtos', 'personalizada'),
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    targetValue: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    currentValue: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    unit: {
      type: DataTypes.ENUM('reais', 'quantidade', 'percentual'),
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('ativa', 'concluida', 'cancelada', 'atrasada'),
      defaultValue: 'ativa',
    },
    priority: {
      type: DataTypes.ENUM('baixa', 'media', 'alta', 'critica'),
      defaultValue: 'media',
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    responsible: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'goals',
  }
);

export default Goal;
