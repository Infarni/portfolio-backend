import { IPortfolioImage } from "./portfolio-image.interface";

export interface IPortfolioImageCreate
  extends Omit<
    IPortfolioImage,
    "id" | "url" | "path" | "portfolioId" | "updatedAt" | "createdAt"
  > {}
