import { ApiProperty } from "@nestjs/swagger";
import { IPortfolioImageCreate } from "../interfaces/portfolio-image-create.interface";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import {
  PORTFOLIO_IMAGE_NAME_MAX_LENGTH,
  PORTFOLIO_IMAGE_NAME_MIN_LENGTH,
} from "../constants/portfolio-image-name.constants";
import {
  PORTFOLIO_IMAGE_DESCRIPTION_MAX_LENGTH,
  PORTFOLIO_IMAGE_DESCRIPTION_MIN_LENGTH,
} from "../constants/portfolio-image-description.constants";

export class PortfolioImageCreateDto implements IPortfolioImageCreate {
  @ApiProperty({
    minLength: PORTFOLIO_IMAGE_NAME_MIN_LENGTH,
    maxLength: PORTFOLIO_IMAGE_NAME_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(PORTFOLIO_IMAGE_NAME_MIN_LENGTH)
  @MaxLength(PORTFOLIO_IMAGE_NAME_MAX_LENGTH)
  name: string;

  @ApiProperty({
    minLength: PORTFOLIO_IMAGE_DESCRIPTION_MIN_LENGTH,
    maxLength: PORTFOLIO_IMAGE_DESCRIPTION_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(PORTFOLIO_IMAGE_DESCRIPTION_MIN_LENGTH)
  @MaxLength(PORTFOLIO_IMAGE_DESCRIPTION_MAX_LENGTH)
  description: string;
}
