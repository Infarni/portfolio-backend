import { Injectable } from "@nestjs/common";
import { IHealthCheckResponse } from "../interfaces/check-response.interface";
import { Sequelize } from "sequelize";
import { InjectConnection } from "@nestjs/sequelize";

@Injectable()
export class HealthService {
  constructor(@InjectConnection() private readonly sequelize: Sequelize) {}

  async check(): Promise<IHealthCheckResponse> {
    const status = true;

    const dbConnection = await this.checkDbConnection();

    return { status, dbConnection };
  }

  private async checkDbConnection(): Promise<boolean> {
    try {
      await this.sequelize.authenticate();

      return true;
    } catch {
      return false;
    }
  }
}
