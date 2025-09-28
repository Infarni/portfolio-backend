import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { PortfolioImageCommentModel } from "../models/portfolio-image-comment.model";
import { IPortfolioImageCommentRepoCreate } from "../interfaces/portfolio/image/comment/repo/create.interface";
import { IPortfolioImageComment } from "../interfaces/portfolio/image/comment/comment.interface";
import { IRepositoryOptions } from "@/common/interfaces/repository-options.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";

@Injectable()
export class PortfolioImageCommentRepository {
  constructor(
    @InjectModel(PortfolioImageCommentModel)
    private readonly portfolioImageCommentModel: typeof PortfolioImageCommentModel,
  ) {}

  async create(
    data: IPortfolioImageCommentRepoCreate,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImageComment> {
    const comment = await this.portfolioImageCommentModel.create(
      { ...data, updatedAt: new Date(), createdAt: new Date() },
      options,
    );

    return comment;
  }

  async findById(
    id: number,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImageComment | null> {
    return await this.portfolioImageCommentModel.findByPk(id, options);
  }

  async findByPortfolioImageId(
    portfolioImageId: number,
    pagination?: IPaginationRequest,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImageComment[]> {
    let offset = undefined;
    let limit = undefined;

    if (pagination) {
      const { page, take } = pagination;

      offset = (page - 1) * take;
      limit = take;
    }

    return await this.portfolioImageCommentModel.findAll({
      where: { portfolioImageId },
      offset,
      limit,
      ...options,
    });
  }

  async deleteById(id: number): Promise<void> {
    await this.portfolioImageCommentModel.destroy({ where: { id } });
  }
}
