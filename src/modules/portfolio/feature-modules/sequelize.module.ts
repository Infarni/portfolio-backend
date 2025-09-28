import { SequelizeModule } from "@nestjs/sequelize";
import { PortfolioModel } from "../models/portfolio.model";
import { PortfolioImageModel } from "../models/portfolio-image.model";
import { PortfolioImageCommentModel } from "../models/portfolio-image-comment.model";

export const SequelizeFeatureModule = SequelizeModule.forFeature([
  PortfolioModel,
  PortfolioImageModel,
  PortfolioImageCommentModel,
]);
