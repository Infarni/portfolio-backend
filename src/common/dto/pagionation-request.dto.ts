import { ApiProperty } from "@nestjs/swagger";
import { IPaginationRequest } from "../interfaces/pagination-request.interface";
import { IsInt, IsNotEmpty, IsPositive, Min } from "class-validator";
import { Type } from "class-transformer";

export class PaginationRequestDto implements IPaginationRequest {
  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  @Min(0)
  @Type(() => Number)
  page: number;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  @IsPositive()
  @Type(() => Number)
  take: number;
}
