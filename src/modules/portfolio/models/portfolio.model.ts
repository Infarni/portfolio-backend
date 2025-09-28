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
import { UserModel } from "@/modules/user/models/user.model";
import { PortfolioImageModel } from "./portfolio-image.model";
import { IPortfolio } from "../interfaces/portfolio/portfolio.interface";
import { IUser } from "@/modules/user/interfaces/user/user.interface";
import { IPortfolioImage } from "../interfaces/portfolio/image/image.interface";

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
