export interface IPortfolioImage {
  id: number;
  name: string;
  description: string;
  url?: string;
  path?: string;
  portfolioId: number;
  updatedAt: Date;
  createdAt: Date;
}
