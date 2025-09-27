import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { INestApplication } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "@/dynamic-modules/config/interfaces/config.interface";
import { EAuthSchema } from "@/common/enums/auth-schema.enum";

export function SwaggerAdapter(app: INestApplication): void {
  const configService = app.get<ConfigService<IConfig>>(ConfigService);

  const version = configService.get<string>("VERSION", { infer: true });

  const config = new DocumentBuilder()
    .setTitle("Portfolio backend")
    .setDescription("Portfolio api documentation")
    .setVersion(version)
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter JWT token",
        in: "header",
      },
      EAuthSchema.BEARER,
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
