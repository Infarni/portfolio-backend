import { IUser } from "@/modules/user/interfaces/user/user.interface";
import { IPortfolioImageCommentRead } from "../interfaces/portfolio/image/comment/read.interface";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { UserReadDto } from "@/modules/user/dto/user-read.dto";

export class PortfolioImageCommentReadDto
  implements IPortfolioImageCommentRead
{
  @Expose()
  @ApiProperty()
  id: number;

  @Expose()
  @ApiProperty()
  text: string;

  @Expose()
  @ApiPropertyOptional({ type: UserReadDto })
  @Type(() => UserReadDto)
  user?: IUser;

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
