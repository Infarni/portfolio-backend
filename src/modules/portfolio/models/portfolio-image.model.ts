import {
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from "sequelize-typescript";
import { PortfolioModel } from "./portfolio.model";
import { IPortfolioImage } from "../interfaces/portfolio/image/image.interface";
import { IPortfolio } from "../interfaces/portfolio/portfolio.interface";

@Table({ tableName: "portfolio_images", timestamps: true })
export class PortfolioImageModel extends Model implements IPortfolioImage {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: number;

  @Column
  name: string;

  @Column
  description: string;

  @Column({ allowNull: true })
  url?: string;

  @Column({ allowNull: true })
  path: string;

  @ForeignKey(() => PortfolioModel)
  @Column
  portfolioId: number;

  @BelongsTo(() => PortfolioModel)
  portfolio: IPortfolio;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
