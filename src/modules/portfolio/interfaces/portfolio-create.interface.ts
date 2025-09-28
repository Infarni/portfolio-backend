import { IPortfolio } from "./portfolio.interface";

export interface IPortfolioCreate
  extends Omit<
    IPortfolio,
    "id" | "user" | "userId" | "updatedAt" | "createdAt"
  > {}
