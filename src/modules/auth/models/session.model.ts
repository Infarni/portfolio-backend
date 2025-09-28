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
import { ISession } from "../interfaces/session/session.interface";

@Table({ tableName: "sessions", timestamps: true })
export class SessionModel extends Model implements ISession {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: number;

  @Column
  userId: number;

  @Column({ allowNull: true })
  ip?: string;

  @UpdatedAt
  @Column
  updatedAt: Date;

  @CreatedAt
  @Column
  createdAt: Date;
}
