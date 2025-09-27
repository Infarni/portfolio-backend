import { SequelizeModule } from "@nestjs/sequelize";
import { ConfigDynamicModule } from "../config/config.module";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "../config/interfaces/config.interface";
import { SEQUELIZE_DIALECT } from "./constants/settings.constants";
import { SEQUELIZE_MODELS } from "./constants/models.constants";

export const SequelizeDynamicModule = SequelizeModule.forRootAsync({
  imports: [ConfigDynamicModule],
  inject: [ConfigService<IConfig>],
  useFactory: async (configService: ConfigService<IConfig>) => {
    const host = configService.get("POSTGRES_HOST");
    const port = configService.get("POSTGRES_PORT");
    const username = configService.get("POSTGRES_USERNAME");
    const password = configService.get("POSTGRES_PASSWORD");
    const database = configService.get("POSTGRES_DATABASE");

    return {
      dialect: SEQUELIZE_DIALECT,
      host,
      port,
      username,
      password,
      database,
      models: SEQUELIZE_MODELS,
    };
  },
});
