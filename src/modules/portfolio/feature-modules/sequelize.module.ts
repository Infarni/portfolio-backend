import { SequelizeModule } from "@nestjs/sequelize";
import { PortfolioModel } from "../models/portfolio.model";

export const SequelizeFeatureModule = SequelizeModule.forFeature([
  PortfolioModel,
]);
