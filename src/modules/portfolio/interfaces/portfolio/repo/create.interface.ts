import { IPortfolio } from "../portfolio.interface";

export interface IPortfolioRepoCreate
  extends Omit<IPortfolio, "id" | "user" | "updatedAt" | "createdAt"> {}
