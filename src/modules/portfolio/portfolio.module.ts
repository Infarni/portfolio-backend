import { Module } from "@nestjs/common";
import { PortfolioService } from "./services/portfolio.service";
import { PortfolioController } from "./controllers/portfolio.controller";
import { PortfolioRepository } from "./repositories/portfolio.repository";
import { SequelizeFeatureModule } from "./feature-modules/sequelize.module";
import { PortfolioOwnGuard } from "./guards/portfolio-own.guard";

@Module({
  imports: [SequelizeFeatureModule],
  controllers: [PortfolioController],
  providers: [PortfolioService, PortfolioRepository, PortfolioOwnGuard],
})
export class PortfolioModule {}
