import { ApiProperty } from "@nestjs/swagger";
import { IPortfolioImageRead } from "../interfaces/portfolio-image-read.interface";
import { Expose } from "class-transformer";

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
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
