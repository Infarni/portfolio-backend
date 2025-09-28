import { IPortfolioImage } from "./image.interface";

export interface IPortfolioImageCreate
  extends Omit<
    IPortfolioImage,
    | "id"
    | "url"
    | "path"
    | "portfolio"
    | "portfolioId"
    | "updatedAt"
    | "createdAt"
  > {}
