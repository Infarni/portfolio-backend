import { ApiProperty } from "@nestjs/swagger";
import { IHealthCheckResponse } from "../interfaces/check-response.interface";

export class HealthCheckResponseDto implements IHealthCheckResponse {
  @ApiProperty()
  status: boolean;

  @ApiProperty()
  dbConnection: boolean;
}
