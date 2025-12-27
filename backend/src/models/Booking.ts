import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';
import { User } from './User.js';

export class Booking extends Model {
  public id!: number;
  public customerName!: string;
  public customerEmail!: string;
  public bookingDate!: Date;
  public bookingType!: 'Full Day' | 'Half Day' | 'Custom';
  public bookingSlot!: 'First Half' | 'Second Half' | null;
  public startTime!: string | null;
  public endTime!: string | null;
  public userId!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Booking.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customerName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    customerEmail: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bookingDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    bookingType: {
      type: DataTypes.ENUM('Full Day', 'Half Day', 'Custom'),
      allowNull: false,
    },
    bookingSlot: {
      type: DataTypes.ENUM('First Half', 'Second Half'),
      allowNull: true,
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Booking',
    tableName: 'bookings',
  }
);

Booking.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Booking, { foreignKey: 'userId' });