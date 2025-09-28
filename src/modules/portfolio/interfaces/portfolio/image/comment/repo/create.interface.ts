import { IPortfolioImageComment } from "../comment.interface";

export interface IPortfolioImageCommentRepoCreate
  extends Omit<
    IPortfolioImageComment,
    "id" | "user" | "updatedAt" | "createdAt"
  > {}
