import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { PortfolioService } from "../services/portfolio.service";

@Injectable()
export class PortfolioOwnGuard implements CanActivate {
  constructor(private readonly portfolioService: PortfolioService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request & { userId: number } = context
      .switchToHttp()
      .getRequest();

    const portfolioIdParam = request.params.portfolioId;

    const id = parseInt(portfolioIdParam, 10);

    if (isNaN(id)) {
      return false;
    }

    const portfolio = await this.portfolioService.readById(id);

    return portfolio.userId === request.userId;
  }
}
