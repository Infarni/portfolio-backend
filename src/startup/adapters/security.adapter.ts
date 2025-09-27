import { IConfig } from "@/dynamic-modules/config/interfaces/config.interface";
import { INestApplication } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

export function SecurityAdapter(app: INestApplication): void {
  const configService = app.get<ConfigService<IConfig>>(ConfigService);

  app.enableCors({
    origin: [configService.get("CORS_ORIGINS").split("\n")],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    allowedHeaders: "*",
  });
}
