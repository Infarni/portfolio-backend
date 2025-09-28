import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { PortfolioImageService } from "../services/portfolio-image.service";
import { PortfolioService } from "../services/portfolio.service";

@Injectable()
export class PortfolioImageOwnGuard implements CanActivate {
  constructor(
    private readonly portfolioService: PortfolioService,
    private readonly portfolioImageService: PortfolioImageService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request & { userId: number } = context
      .switchToHttp()
      .getRequest();

    const portfolioImageIdParam = request.params.portfolioImageId;

    const id = parseInt(portfolioImageIdParam, 10);

    if (isNaN(id)) {
      return false;
    }

    const portfolioImage = await this.portfolioImageService.readById(id);
    const portfolio = await this.portfolioService.readById(
      portfolioImage.portfolioId,
    );

    return portfolio.userId === request.userId;
  }
}
