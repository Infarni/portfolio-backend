import { IUser } from "@/modules/user/interfaces/user/user.interface";
import { IPortfolioImage } from "./image/image.interface";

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
