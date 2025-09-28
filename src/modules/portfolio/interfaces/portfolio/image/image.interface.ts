import { IPortfolio } from "../portfolio.interface";

export interface IPortfolioImage {
  id: number;
  name: string;
  description: string;
  url?: string;
  path?: string;
  portfolioId: number;
  portfolio?: IPortfolio;
  updatedAt: Date;
  createdAt: Date;
}
