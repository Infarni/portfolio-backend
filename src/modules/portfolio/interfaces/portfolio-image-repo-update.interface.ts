import { IPortfolioImage } from "./portfolio-image.interface";

export interface IPortfolioImageRepoUpdate
  extends Partial<Omit<IPortfolioImage, "id" | "portfolio" | "portfolioId">> {}
