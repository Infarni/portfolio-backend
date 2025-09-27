import { HttpStatus } from "@nestjs/common";
import { IHttpException } from "../interfaces/http-exception.interface";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class HttpExceptionDto implements IHttpException {
  @ApiProperty({ type: Number })
  status: HttpStatus;

  @ApiProperty()
  error: string;

  @ApiPropertyOptional()
  message?: string;
}
