import { SessionModel } from "@/modules/auth/models/session.model";
import { PortfolioImageCommentModel } from "@/modules/portfolio/models/portfolio-image-comment.model";
import { PortfolioImageModel } from "@/modules/portfolio/models/portfolio-image.model";
import { PortfolioModel } from "@/modules/portfolio/models/portfolio.model";
import { UserModel } from "@/modules/user/models/user.model";

export const SEQUELIZE_MODELS = [
  UserModel,
  SessionModel,
  PortfolioModel,
  PortfolioImageModel,
  PortfolioImageCommentModel,
];
