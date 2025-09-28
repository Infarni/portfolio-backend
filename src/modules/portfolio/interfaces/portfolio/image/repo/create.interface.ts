import { IPortfolioImage } from "../image.interface";

export interface IPortfolioImageRepoCreate
  extends Omit<
    IPortfolioImage,
    "id" | "portfolio" | "updatedAt" | "createdAt"
  > {}
