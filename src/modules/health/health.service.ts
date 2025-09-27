import { Injectable } from "@nestjs/common";
import { IHealthCheckResponse } from "./interfaces/check-response.interface";

@Injectable()
export class HealthService {
  check(): IHealthCheckResponse {
    return { status: true };
  }
}
