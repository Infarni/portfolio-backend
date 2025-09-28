import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { PortfolioImageRepository } from "../repositories/portfolio-image.repository";
import * as fs from "fs/promises";
import * as path from "path";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "@/dynamic-modules/config/interfaces/config.interface";
import { IPaginationRequest } from "@/common/interfaces/pagination-request.interface";
import { PortfolioModel } from "../models/portfolio.model";
import { InjectConnection } from "@nestjs/sequelize";
import { Sequelize } from "sequelize-typescript";
import { PortfolioRepository } from "../repositories/portfolio.repository";
import { EError } from "@/common/enums/errors.enum";
import { UserModel } from "@/modules/user/models/user.model";
import { IPortfolioImageCreate } from "../interfaces/portfolio/image/create.interface";
import { IPortfolioImage } from "../interfaces/portfolio/image/image.interface";

@Injectable()
export class PortfolioImageService {
  private readonly baseApiUrl: string;

  constructor(
    @InjectConnection() private readonly sequelize: Sequelize,
    private readonly portfolioImageRepository: PortfolioImageRepository,
    private readonly portfolioRepository: PortfolioRepository,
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
    const transaction = await this.sequelize.transaction();

    try {
      const portfolio = await this.portfolioRepository.findById(portfolioId, {
        transaction,
      });

      const portfolioImage = await this.portfolioImageRepository.create(
        {
          ...data,
          portfolioId,
          url: null,
        },
        { transaction },
      );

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

      const updatedPortfolioImage =
        await this.portfolioImageRepository.updateById(
          portfolioImage.id,
          {
            url: fileUrl,
            path: filePath,
          },
          { transaction },
        );

      await transaction.commit();

      return updatedPortfolioImage;
    } catch {
      await transaction.rollback();

      throw new InternalServerErrorException(EError.UNKNOWN_ERROR);
    }
  }

  async readById(id: number): Promise<IPortfolioImage> {
    return await this.portfolioImageRepository.findById(id);
  }

  async readAll(pagination: IPaginationRequest): Promise<IPortfolioImage[]> {
    return await this.portfolioImageRepository.findAll(pagination, {
      include: [{ model: PortfolioModel, include: [UserModel] }],
    });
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
      throw new InternalServerErrorException("File already exists");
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
