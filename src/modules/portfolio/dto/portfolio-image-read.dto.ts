import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { PortfolioReadDto } from "./portfolio-read.dto";
import { IPortfolioImageRead } from "../interfaces/portfolio/image/read.interface";
import { IPortfolio } from "../interfaces/portfolio/portfolio.interface";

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
