import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IPortfolioImageRead } from "../interfaces/portfolio-image-read.interface";
import { Expose, Type } from "class-transformer";
import { IPortfolio } from "../interfaces/portfolio.interface";
import { PortfolioReadDto } from "./portfolio-read.dto";

export class PortfolioImageReadDto implements IPortfolioImageRead {
  @Expose()
  @ApiProperty()
  id: number;

  @Expose()
  @ApiProperty()
  name: string;

  @Expose()
  @ApiProperty()
  description: string;

  @Expose()
  @ApiProperty()
  url: string;

  @Expose()
  @ApiProperty()
  portfolioId: number;

  @Expose()
  @ApiPropertyOptional({ type: PortfolioReadDto })
  @Type(() => PortfolioReadDto)
  portfolio: IPortfolio;

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
