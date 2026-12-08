import { DataTypes, Model, type Optional } from "sequelize";
import sequelizeConnection from '../conf/sequelize.connection.ts'

const sequelize = sequelizeConnection.getSequelize()

export interface OfferAttributes {
  id: number;
  name: string;
  code: string;
  discountPercentage: number;
  isUsed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type OfferCreationAttributes = Optional<OfferAttributes, "id" | "isUsed">;

export interface OfferI
  extends Model<OfferAttributes, OfferCreationAttributes>,
    OfferAttributes {}

export const Offer = (sequelize as unknown as { sequelize: typeof sequelize }).sequelize.define<OfferI>(
  "Offer",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 255],
      },
    },
    code: {
      type: DataTypes.STRING(6),
      allowNull: false,
      unique: true,
      validate: {
        is: /^\d{6}$/,
      },
    },
    discountPercentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: true,
        min: 1,
        max: 100,
      },
    },
    isUsed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "Offers",
    timestamps: true,
  }
);
