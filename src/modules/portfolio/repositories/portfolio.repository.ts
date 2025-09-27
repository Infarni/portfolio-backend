import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { PortfolioModel } from "../models/portfolio.model";
import { IPortfolio } from "../interfaces/portfolio.interface";
import { IPortfolioRepoCreate } from "../interfaces/portfolio-repo-create.interface";

@Injectable()
export class PortfolioRepository {
  constructor(
    @InjectModel(PortfolioModel)
    private readonly portfolioModel: typeof PortfolioModel,
  ) {}

  async create(data: IPortfolioRepoCreate): Promise<IPortfolio> {
    const portfolio = await this.portfolioModel.create({
      ...data,
      updatedAt: new Date(),
      createdAt: new Date(),
    });

    return portfolio;
  }

  async findById(id: number): Promise<IPortfolio | null> {
    return await this.portfolioModel.findByPk(id);
  }

  async deleteById(id: number): Promise<void> {
    await this.portfolioModel.destroy({ where: { id } });
  }
}
