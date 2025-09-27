import {
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from "sequelize-typescript";
import { IPortfolio } from "../interfaces/portfolio.interface";

@Table({ tableName: "portfolios", timestamps: true })
export class PortfolioModel extends Model implements IPortfolio {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: number;

  @Column
  name: string;

  @Column
  description: string;

  @Column
  userId: number;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
