import { IPortfolioImageComment } from "./comment.interface";

export interface IPortfolioImageCommentCreate
  extends Omit<
    IPortfolioImageComment,
    "id" | "portfolioImageId" | "userId" | "user" | "updatedAt" | "createdAt"
  > {}
