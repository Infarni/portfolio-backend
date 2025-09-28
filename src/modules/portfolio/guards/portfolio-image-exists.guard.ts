import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Request } from "express";
import { EError } from "@/common/enums/errors.enum";
import { PortfolioImageService } from "../services/portfolio-image.service";

@Injectable()
export class PortfolioImageExistsGuard implements CanActivate {
  constructor(private readonly portfolioImageService: PortfolioImageService) {}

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
    if (!portfolioImage) {
      throw new NotFoundException(EError.PORTFOLIO_IMAGE_NOT_FOUND);
    }

    return true;
  }
}
