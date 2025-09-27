import { INestApplication } from "@nestjs/common";
import { GlobalPrefixAdapter } from "../adapters/global-prefix.adapter";
import { SecurityAdapter } from "../adapters/security.adapter";
import { SwaggerAdapter } from "../adapters/swagger.adapter";
import { ValidationAdapter } from "../adapters/validation.adapter";

export async function enableAdapters(app: INestApplication): Promise<void> {
  GlobalPrefixAdapter(app);

  SecurityAdapter(app);

  SwaggerAdapter(app);

  ValidationAdapter(app);
}
