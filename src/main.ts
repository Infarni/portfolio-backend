import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { NestExpressApplication } from "@nestjs/platform-express";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "./dynamic-modules/config/interfaces/config.interface";
import { enableAdapters } from "./startup/utils/enable-adapters.util";

async function bootstrap() {
  const app: NestExpressApplication =
    await NestFactory.create<NestExpressApplication>(AppModule);

  await enableAdapters(app);

  const configService = app.get<ConfigService<IConfig>>(ConfigService);

  const port = configService.get("PORT", { infer: true });

  await app.listen(port, "0.0.0.0");

  console.log(`Server running on http://0.0.0.0:${port}`);
  console.log(`Docs running on http://0.0.0.0:${port}/docs`);
}

bootstrap();
