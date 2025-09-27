import { ApiProperty } from "@nestjs/swagger";
import { IPortfolioRead } from "../interfaces/portfolio-read.interface";
import { Expose } from "class-transformer";

export class PortfolioReadDto implements IPortfolioRead {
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
  userId: number;

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
