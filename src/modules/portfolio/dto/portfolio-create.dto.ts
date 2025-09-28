import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import {
  PORTFOLIO_NAME_MAX_LENGTH,
  PORTFOLIO_NAME_MIN_LENGTH,
} from "../constants/portfolio-name.constants";
import {
  PORTFOLIO_DESCRIPTION_MAX_LENGTH,
  PORTFOLIO_DESCRIPTION_MIN_LENGTH,
} from "../constants/portfolio-description.constants";
import { IPortfolioCreate } from "../interfaces/portfolio/create.interface";

export class PortfolioCreateDto implements IPortfolioCreate {
  @ApiProperty({
    minLength: PORTFOLIO_NAME_MIN_LENGTH,
    maxLength: PORTFOLIO_NAME_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(PORTFOLIO_NAME_MIN_LENGTH)
  @MaxLength(PORTFOLIO_NAME_MAX_LENGTH)
  name: string;

  @ApiProperty({
    minLength: PORTFOLIO_DESCRIPTION_MIN_LENGTH,
    maxLength: PORTFOLIO_DESCRIPTION_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(PORTFOLIO_DESCRIPTION_MIN_LENGTH)
  @MaxLength(PORTFOLIO_DESCRIPTION_MAX_LENGTH)
  description: string;
}
