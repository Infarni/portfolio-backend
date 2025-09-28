import { IPortfolioImage } from "./portfolio-image.interface";

export interface IPortfolioImageRead
  extends Omit<IPortfolioImage, "portfolioId"> {
  url: string;
}
