import { Module } from "@nestjs/common";
import { PortfolioService } from "./services/portfolio.service";
import { PortfolioController } from "./controllers/portfolio.controller";
import { PortfolioRepository } from "./repositories/portfolio.repository";
import { SequelizeFeatureModule } from "./feature-modules/sequelize.module";
import { PortfolioOwnGuard } from "./guards/portfolio-own.guard";
import { PortfolioImageService } from "./services/portfolio-image.service";
import { PortfolioImageRepository } from "./repositories/portfolio-image.repository";
import { PortfolioImageController } from "./controllers/portfolio-image.controller";

@Module({
  imports: [SequelizeFeatureModule],
  controllers: [PortfolioController, PortfolioImageController],
  providers: [
    PortfolioService,
    PortfolioRepository,
    PortfolioOwnGuard,
    PortfolioImageService,
    PortfolioImageRepository,
  ],
})
export class PortfolioModule {}
