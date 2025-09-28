import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Request } from "express";
import { PortfolioService } from "../services/portfolio.service";
import { EError } from "@/common/enums/errors.enum";

@Injectable()
export class PortfolioExistsGuard implements CanActivate {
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
    if (!portfolio) {
      throw new NotFoundException(EError.PORTFOLIO_NOT_FOUND);
    }

    return true;
  }
}
