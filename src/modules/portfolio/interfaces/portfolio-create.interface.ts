import { IPortfolio } from "./portfolio.interface";

export interface IPortfolioCreate
  extends Omit<IPortfolio, "id" | "userId" | "updatedAt" | "createdAt"> {}
