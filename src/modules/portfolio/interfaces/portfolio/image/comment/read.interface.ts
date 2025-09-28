import { IPortfolioImageComment } from "./comment.interface";

export interface IPortfolioImageCommentRead
  extends Omit<IPortfolioImageComment, "userId" | "portfolioImageId"> {}
