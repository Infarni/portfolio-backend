import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { PortfolioModel } from "../models/portfolio.model";
import { IRepositoryOptions } from "@/common/interfaces/repository-options.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { IPortfolioRepoCreate } from "../interfaces/portfolio/repo/create.interface";
import { IPortfolio } from "../interfaces/portfolio/portfolio.interface";

@Injectable()
export class PortfolioRepository {
  constructor(
    @InjectModel(PortfolioModel)
    private readonly portfolioModel: typeof PortfolioModel,
  ) {}

  async create(
    data: IPortfolioRepoCreate,
    options?: IRepositoryOptions,
  ): Promise<IPortfolio> {
    const portfolio = await this.portfolioModel.create({
      ...data,
      updatedAt: new Date(),
      createdAt: new Date(),
      ...options,
    });

    return portfolio;
  }

  async findById(
    id: number,
    options?: IRepositoryOptions,
  ): Promise<IPortfolio | null> {
    return await this.portfolioModel.findByPk(id, options);
  }

  async findByUserId(
    userId: number,
    pagination?: IPaginationRequest,
    options?: IRepositoryOptions,
  ): Promise<IPortfolio[]> {
    let offset = undefined;
    let limit = undefined;

    if (pagination) {
      const { page, take } = pagination;

      offset = (page - 1) * take;
      limit = take;
    }

    return await this.portfolioModel.findAll({
      where: { userId },
      offset,
      limit,
      ...options,
    });
  }

  async deleteById(id: number, options?: IRepositoryOptions): Promise<void> {
    await this.portfolioModel.destroy({ where: { id }, ...options });
  }
}
