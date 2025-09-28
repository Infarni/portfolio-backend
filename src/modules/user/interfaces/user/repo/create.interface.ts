import { IUser } from "../user.interface";

export interface IUserRepoCreate
  extends Omit<IUser, "id" | "updatedAt" | "createdAt"> {}
