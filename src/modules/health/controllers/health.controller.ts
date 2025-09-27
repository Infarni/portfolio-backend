import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { HealthService } from "../services/health.service";
import { IHealthCheckResponse } from "../interfaces/check-response.interface";
import { HealthCheckResponseDto } from "../dto/check-response.dto";

const NAMESPACE = "health";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @ApiOkResponse({ type: HealthCheckResponseDto })
  @Get("check")
  async check(): Promise<IHealthCheckResponse> {
    return await this.healthService.check();
  }
}
