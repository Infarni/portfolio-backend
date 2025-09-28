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
import { IPortfolioImageComment } from "../interfaces/portfolio/image/comment/comment.interface";
import { IUser } from "@/modules/user/interfaces/user/user.interface";
import { UserModel } from "@/modules/user/models/user.model";
import { PortfolioImageModel } from "./portfolio-image.model";

@Table({ tableName: "portfolio_image_comments", timestamps: true })
export class PortfolioImageCommentModel
  extends Model
  implements IPortfolioImageComment
{
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: number;

  @Column
  text: string;

  @ForeignKey(() => PortfolioImageModel)
  @Column
  portfolioImageId: number;

  @ForeignKey(() => UserModel)
  @Column
  userId: number;

  @BelongsTo(() => UserModel)
  user?: IUser;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
