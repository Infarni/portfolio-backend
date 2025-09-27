import { Injectable } from "@nestjs/common";
import { PortfolioRepository } from "../repositories/portfolio.repository";
import { IPortfolioCreate } from "../interfaces/portfolio-create.interface";
import { IPortfolio } from "../interfaces/portfolio.interface";

@Injectable()
export class PortfolioService {
  constructor(private readonly portfolioRepository: PortfolioRepository) {}

  async create(data: IPortfolioCreate, userId: number): Promise<IPortfolio> {
    const portfolio = await this.portfolioRepository.create({
      ...data,
      userId,
    });

    return portfolio;
  }

  async readById(id: number): Promise<IPortfolio | null> {
    return await this.portfolioRepository.findById(id);
  }

  async deleteById(id: number): Promise<void> {
    await this.portfolioRepository.deleteById(id);
  }
}
