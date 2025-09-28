import { ISession } from "../session.interface";

export interface ISessionRepoCreate
  extends Omit<ISession, "id" | "updatedAt" | "createdAt"> {}
