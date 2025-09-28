import { Injectable } from "@nestjs/common";
import { PortfolioImageRepository } from "../repositories/portfolio-image.repository";
import { IPortfolioImageCreate } from "../interfaces/portfolio-image-create.interface";
import { IPortfolioImage } from "../interfaces/portfolio-image.interface";
import * as fs from "fs/promises";
import * as path from "path";
import { PortfolioService } from "./portfolio.service";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "@/dynamic-modules/config/interfaces/config.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";

@Injectable()
export class PortfolioImageService {
  private readonly baseApiUrl: string;

  constructor(
    private readonly portfolioImageRepository: PortfolioImageRepository,
    private readonly portfolioService: PortfolioService,
    configService: ConfigService<IConfig>,
  ) {
    this.baseApiUrl = configService.get("BASE_API_URL");
  }

  async create(
    data: IPortfolioImageCreate,
    portfolioId: number,
    fileExtension: string,
    buffer: Buffer,
  ): Promise<IPortfolioImage> {
    const portfolio = await this.portfolioService.readById(portfolioId);

    const portfolioImage = await this.portfolioImageRepository.create({
      ...data,
      portfolioId,
      url: null,
    });

    const filePath = this.getImageFilePath(
      portfolio.userId,
      portfolioId,
      portfolioImage.id,
      fileExtension,
    );

    await this.saveImageFile(filePath, buffer);

    const fileUrl = this.getImageFileUrl(
      portfolio.userId,
      portfolioId,
      portfolioImage.id,
      fileExtension,
    );

    return await this.portfolioImageRepository.updateById(portfolioImage.id, {
      url: fileUrl,
      path: filePath,
    });
  }

  async readById(id: number): Promise<IPortfolioImage> {
    return await this.portfolioImageRepository.findById(id);
  }

  async readAll(pagination: IPaginationRequest): Promise<IPortfolioImage[]> {
    return await this.portfolioImageRepository.findAll(pagination);
  }

  async readByPortfolioId(
    portfolioId: number,
    pagination: IPaginationRequest,
  ): Promise<IPortfolioImage[]> {
    return await this.portfolioImageRepository.findByPortfolioId(
      portfolioId,
      pagination,
    );
  }

  async deleteById(id: number): Promise<void> {
    const portfolioImage = await this.portfolioImageRepository.findById(id);
    if (!portfolioImage) {
      return;
    }

    await this.removeImageFile(portfolioImage.path);

    await this.portfolioImageRepository.deleteById(id);
  }

  private async saveImageFile(filePath: string, buffer: Buffer): Promise<void> {
    try {
      await fs.access(filePath);
    } catch {
      await fs.writeFile(filePath, buffer);
    }
  }

  private async removeImageFile(filePath: string): Promise<void> {
    try {
      await fs.access(filePath);
      await fs.rm(filePath);
    } catch {}
  }

  private getImageFilePath(
    userId: number,
    portfolioId: number,
    imageId: number,
    extension: string,
  ): string {
    const filePath = path.join(
      process.cwd(),
      "media",
      "users",
      userId.toString(),
      portfolioId.toString(),
      `${imageId}.${extension}`,
    );

    return filePath;
  }

  private getImageFileUrl(
    userId: number,
    portfolioId: number,
    imageId: number,
    extension: string,
  ): string {
    const fileUrl = `${this.baseApiUrl}/media/users/${userId}/${portfolioId}/${imageId}.${extension}`;

    return fileUrl;
  }
}
