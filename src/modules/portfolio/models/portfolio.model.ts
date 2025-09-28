import {
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from "sequelize-typescript";
import { IPortfolio } from "../interfaces/portfolio.interface";
import { UserModel } from "@/modules/user/models/user.model";
import { IUser } from "@/modules/user/interfaces/user.interface";
import { IPortfolioImage } from "../interfaces/portfolio-image.interface";
import { PortfolioImageModel } from "./portfolio-image.model";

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

  @ForeignKey(() => UserModel)
  @Column
  userId: number;

  @BelongsTo(() => UserModel)
  user: IUser;

  @HasMany(() => PortfolioImageModel)
  images?: IPortfolioImage[];

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
