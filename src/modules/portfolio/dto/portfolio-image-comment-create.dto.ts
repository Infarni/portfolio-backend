import { ApiProperty } from "@nestjs/swagger";
import { IPortfolioImageCommentCreate } from "../interfaces/portfolio/image/comment/create.interface";
import {
  PORTFOLIO_IMAGE_COMMENT_TEXT_MAX_LENGTH,
  PORTFOLIO_IMAGE_COMMENT_TEXT_MIN_LENGTH,
} from "../constants/portfolio-image-commen-text.constants";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class PortfolioImageCommentCreateDto
  implements IPortfolioImageCommentCreate
{
  @ApiProperty({
    minLength: PORTFOLIO_IMAGE_COMMENT_TEXT_MIN_LENGTH,
    maxLength: PORTFOLIO_IMAGE_COMMENT_TEXT_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(PORTFOLIO_IMAGE_COMMENT_TEXT_MIN_LENGTH)
  @MaxLength(PORTFOLIO_IMAGE_COMMENT_TEXT_MAX_LENGTH)
  text: string;
}
