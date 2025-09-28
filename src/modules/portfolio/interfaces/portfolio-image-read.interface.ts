import { IPortfolioImage } from "./portfolio-image.interface";

export interface IPortfolioImageRead extends Omit<IPortfolioImage, "path"> {
  url: string;
}
