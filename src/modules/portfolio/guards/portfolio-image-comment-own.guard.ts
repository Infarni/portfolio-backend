import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { PortfolioImageCommentService } from "../services/portfolio-image-comment.service";

@Injectable()
export class PortfolioImageCommentOwnGuard implements CanActivate {
  constructor(
    private readonly portfolioImageCommentService: PortfolioImageCommentService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request & { userId: number } = context
      .switchToHttp()
      .getRequest();

    const portfolioImageCommentIdParam = request.params.portfolioImageCommentId;

    const id = parseInt(portfolioImageCommentIdParam, 10);

    if (isNaN(id)) {
      return false;
    }

    const comment = await this.portfolioImageCommentService.readById(id);

    return comment.userId === request.userId;
  }
}
