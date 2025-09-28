import { Includeable, Transaction } from "sequelize";

export interface IRepositoryOptions {
  transaction?: Transaction;
  include?: Includeable | Includeable[];
}
