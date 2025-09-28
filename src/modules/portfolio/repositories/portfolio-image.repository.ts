import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { PortfolioImageModel } from "../models/portfolio-image.model";
import { IPortfolioImageRepoCreate } from "../interfaces/portfolio-image-repo-create.interface";
import { IPortfolioImage } from "../interfaces/portfolio-image.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { IPortfolioImageRepoUpdate } from "../interfaces/portfolio-image-repo-update.interface";

@Injectable()
export class PortfolioImageRepository {
  constructor(
    @InjectModel(PortfolioImageModel)
    private readonly portfolioImageModel: typeof PortfolioImageModel,
  ) {}

  async create(data: IPortfolioImageRepoCreate): Promise<IPortfolioImage> {
    const portfolio = await this.portfolioImageModel.create({
      ...data,
      updatedAt: new Date(),
      createdAt: new Date(),
    });

    return portfolio;
  }

  async findById(id: number): Promise<IPortfolioImage | null> {
    return await this.portfolioImageModel.findByPk(id);
  }

  async findAll(pagination?: IPaginationRequest): Promise<IPortfolioImage[]> {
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
    });
  }

  async findByPortfolioId(
    portfolioId: number,
    pagination?: IPaginationRequest,
  ): Promise<IPortfolioImage[]> {
    let offset = undefined;
    let limit = undefined;

    if (pagination) {
      const { page, take } = pagination;

      offset = (page - 1) * take;
      limit = take;
    }

    return await this.portfolioImageModel.findAll({
      where: { portfolioId },
      order: [["createdAt", "DESC"]],
      offset,
      limit,
    });
  }

  async updateById(
    id: number,
    data: IPortfolioImageRepoUpdate,
  ): Promise<IPortfolioImage> {
    const result = await this.portfolioImageModel.update(data, {
      where: { id },
      returning: true,
    });

    return result[1][0];
  }

  async deleteById(id: number): Promise<void> {
    await this.portfolioImageModel.destroy({ where: { id } });
  }
}
