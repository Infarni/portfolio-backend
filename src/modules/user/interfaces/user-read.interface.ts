import { IUser } from "./user.interface";

export interface IUserRead extends Omit<IUser, "passwordHash"> {}
