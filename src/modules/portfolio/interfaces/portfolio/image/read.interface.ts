import { IPortfolioImage } from "./image.interface";

export interface IPortfolioImageRead extends Omit<IPortfolioImage, "path"> {
  url: string;
}
