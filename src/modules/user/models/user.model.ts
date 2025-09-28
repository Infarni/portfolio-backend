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
import { IUser } from "../interfaces/user/user.interface";

@Table({ tableName: "users", timestamps: true })
export class UserModel extends Model implements IUser {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  name: string;

  @Column
  passwordHash: string;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
