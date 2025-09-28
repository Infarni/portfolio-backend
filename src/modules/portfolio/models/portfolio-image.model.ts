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
import { IPortfolioImage } from "../interfaces/portfolio-image.interface";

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

  @Column
  portfolioId: number;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
