import { IUser } from "./user.interface";

export interface IUserCreate
  extends Omit<IUser, "id" | "passwordHash" | "updatedAt" | "createdAt"> {
  password: string;
}
