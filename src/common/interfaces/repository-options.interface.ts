import { Transaction } from "sequelize";

export interface IRepositoryOptions {
  transaction?: Transaction;
}
