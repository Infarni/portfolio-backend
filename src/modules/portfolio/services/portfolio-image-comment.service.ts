import { Injectable } from "@nestjs/common";
import { PortfolioImageCommentRepository } from "../repositories/portfolio-image-comment.repository";
import { IPortfolioImageCommentCreate } from "../interfaces/portfolio/image/comment/create.interface";
import { IPortfolioImageComment } from "../interfaces/portfolio/image/comment/comment.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { UserModel } from "@/modules/user/models/user.model";

@Injectable()
export class PortfolioImageCommentService {
  constructor(
    private readonly portfolioImageCommentRepository: PortfolioImageCommentRepository,
  ) {}

  async create(
    data: IPortfolioImageCommentCreate,
    portfolioImageId: number,
    userId: number,
  ): Promise<IPortfolioImageComment> {
    return await this.portfolioImageCommentRepository.create(
      {
        ...data,
        portfolioImageId,
        userId,
      },
      { include: [UserModel] },
    );
  }

  async readById(id: number): Promise<IPortfolioImageComment | null> {
    return await this.portfolioImageCommentRepository.findById(id);
  }

  async readByPortfolioImageId(
    portfolioImageId: number,
    pagination: IPaginationRequest,
  ): Promise<IPortfolioImageComment[]> {
    return await this.portfolioImageCommentRepository.findByPortfolioImageId(
      portfolioImageId,
      pagination,
      { include: [UserModel] },
    );
  }

  async deleteById(id: number): Promise<void> {
    await this.portfolioImageCommentRepository.deleteById(id);
  }
}
