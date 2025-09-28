import { Injectable } from "@nestjs/common";
import { PortfolioRepository } from "../repositories/portfolio.repository";
import * as path from "path";
import * as fs from "fs/promises";
import { UserModel } from "@/modules/user/models/user.model";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { PortfolioImageModel } from "../models/portfolio-image.model";
import { IPortfolio } from "../interfaces/portfolio/portfolio.interface";
import { IPortfolioCreate } from "../interfaces/portfolio/create.interface";

@Injectable()
export class PortfolioService {
  constructor(private readonly portfolioRepository: PortfolioRepository) {}

  async create(data: IPortfolioCreate, userId: number): Promise<IPortfolio> {
    const portfolio = await this.portfolioRepository.create({
      ...data,
      userId,
    });

    await this.createPortfolioDir(portfolio.id, userId);

    return portfolio;
  }

  async readById(id: number): Promise<IPortfolio | null> {
    return await this.portfolioRepository.findById(id, {
      include: [UserModel, PortfolioImageModel],
    });
  }

  async readByUserId(
    userId: number,
    pagination: IPaginationRequest,
  ): Promise<IPortfolio[]> {
    return await this.portfolioRepository.findByUserId(userId, pagination);
  }

  async deleteById(id: number): Promise<void> {
    const portfolio = await this.portfolioRepository.findById(id);
    if (!portfolio) {
      return;
    }

    await this.removePortfolioDir(id, portfolio.userId);

    await this.portfolioRepository.deleteById(id);
  }

  private async createPortfolioDir(
    portfolioId: number,
    userId: number,
  ): Promise<void> {
    const dirPath = path.join(
      process.cwd(),
      "media",
      "users",
      userId.toString(),
      portfolioId.toString(),
    );

    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  private async removePortfolioDir(
    portfolioId: number,
    userId: number,
  ): Promise<void> {
    const dirPath = path.join(
      process.cwd(),
      "media",
      "users",
      userId.toString(),
      portfolioId.toString(),
    );

    try {
      await fs.access(dirPath);
      await fs.rmdir(dirPath, { recursive: true });
    } catch {}
  }
}
