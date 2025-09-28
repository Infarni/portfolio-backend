import { IUser } from "@/modules/user/interfaces/user/user.interface";

export interface IPortfolioImageComment {
  id: number;

  text: string;

  portfolioImageId: number;

  userId: number;
  user?: IUser;

  updatedAt: Date;
  createdAt: Date;
}
