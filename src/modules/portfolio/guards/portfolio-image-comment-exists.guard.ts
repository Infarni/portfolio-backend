import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Request } from "express";
import { EError } from "@/common/enums/errors.enum";
import { PortfolioImageCommentService } from "../services/portfolio-image-comment.service";

@Injectable()
export class PortfolioImageCommentExistsGuard implements CanActivate {
  constructor(
    private readonly portfolioImageCommentService: PortfolioImageCommentService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request & { userId: number } = context
      .switchToHttp()
      .getRequest();

    const portfoliImageCommentIdParam = request.params.portfolioImageCommentId;

    const id = parseInt(portfoliImageCommentIdParam, 10);

    if (isNaN(id)) {
      return false;
    }

    const comment = await this.portfolioImageCommentService.readById(id);
    if (!comment) {
      throw new NotFoundException(EError.PORTFOLIO_IMAGE_COMMENT_NOT_FOUND);
    }

    return true;
  }
}
