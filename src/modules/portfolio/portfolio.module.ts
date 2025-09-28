import { Module } from "@nestjs/common";
import { PortfolioService } from "./services/portfolio.service";
import { PortfolioController } from "./controllers/portfolio.controller";
import { PortfolioRepository } from "./repositories/portfolio.repository";
import { SequelizeFeatureModule } from "./feature-modules/sequelize.module";
import { PortfolioOwnGuard } from "./guards/portfolio-own.guard";
import { PortfolioImageService } from "./services/portfolio-image.service";
import { PortfolioImageRepository } from "./repositories/portfolio-image.repository";
import { PortfolioImageCommentService } from "./services/portfolio-image-comment.service";
import { PortfolioImageCommentRepository } from "./repositories/portfolio-image-comment.repository";
import { PortfolioImageCommentExistsGuard } from "./guards/portfolio-image-comment-exists.guard";
import { PortfolioImageCommentOwnGuard } from "./guards/portfolio-image-comment-own.guard";

@Module({
  imports: [SequelizeFeatureModule],
  controllers: [PortfolioController],
  providers: [
    PortfolioService,
    PortfolioRepository,
    PortfolioOwnGuard,
    PortfolioImageService,
    PortfolioImageRepository,
    PortfolioImageCommentService,
    PortfolioImageCommentRepository,
    PortfolioImageCommentExistsGuard,
    PortfolioImageCommentOwnGuard,
  ],
})
export class PortfolioModule {}
