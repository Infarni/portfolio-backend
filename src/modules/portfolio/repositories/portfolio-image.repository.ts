import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { PortfolioImageModel } from "../models/portfolio-image.model";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { IRepositoryOptions } from "@/common/interfaces/repository-options.interface";
import { IPortfolioImageRepoCreate } from "../interfaces/portfolio/image/repo/create.interface";
import { IPortfolioImage } from "../interfaces/portfolio/image/image.interface";
import { IPortfolioImageRepoUpdate } from "../interfaces/portfolio/image/repo/update.interface";

@Injectable()
export class PortfolioImageRepository {
  constructor(
    @InjectModel(PortfolioImageModel)
    private readonly portfolioImageModel: typeof PortfolioImageModel,
  ) {}

  async create(
    data: IPortfolioImageRepoCreate,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImage> {
    const portfolio = await this.portfolioImageModel.create(
      {
        ...data,
        updatedAt: new Date(),
        createdAt: new Date(),
      },
      options,
    );

    return portfolio;
  }

  async findById(
    id: number,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImage | null> {
    return await this.portfolioImageModel.findByPk(id, options);
  }

  async findAll(
    pagination?: IPaginationRequest,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImage[]> {
    let offset = undefined;
    let limit = undefined;

    if (pagination) {
      const { page, take } = pagination;

      offset = (page - 1) * take;
      limit = take;
    }

    return await this.portfolioImageModel.findAll({
      order: [["createdAt", "DESC"]],
      offset,
      limit,
      ...options,
    });
  }

  async updateById(
    id: number,
    data: IPortfolioImageRepoUpdate,
    options?: IRepositoryOptions,
  ): Promise<IPortfolioImage> {
    const result = await this.portfolioImageModel.update(data, {
      where: { id },
      returning: true,
      ...options,
    });

    return result[1][0];
  }

  async deleteById(id: number, options?: IRepositoryOptions): Promise<void> {
    await this.portfolioImageModel.destroy({ where: { id }, ...options });
  }
}
