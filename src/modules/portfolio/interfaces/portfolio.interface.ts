import { IUser } from "@/modules/user/interfaces/user.interface";
import { IPortfolioImage } from "./portfolio-image.interface";

export interface IPortfolio {
  id: number;
  name: string;
  description: string;

  userId: number;
  user?: IUser;

  images?: IPortfolioImage[];

  updatedAt: Date;
  createdAt: Date;
}
