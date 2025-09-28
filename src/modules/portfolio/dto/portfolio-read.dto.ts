import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { UserReadDto } from "@/modules/user/dto/user-read.dto";
import { PortfolioImageReadDto } from "./portfolio-image-read.dto";
import { IPortfolioRead } from "../interfaces/portfolio/read.interface";
import { IUser } from "@/modules/user/interfaces/user/user.interface";
import { IPortfolioImage } from "../interfaces/portfolio/image/image.interface";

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
  @ApiPropertyOptional({ type: UserReadDto })
  @Type(() => UserReadDto)
  user?: IUser;

  @Expose()
  @ApiPropertyOptional({ type: PortfolioImageReadDto })
  @Type(() => PortfolioImageReadDto)
  images?: IPortfolioImage[];

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
