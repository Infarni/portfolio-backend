import { Module } from "@nestjs/common";
import { HealthModule } from "./modules/health/health.module";
import { ConfigDynamicModule } from "./dynamic-modules/config/config.module";

@Module({
  imports: [ConfigDynamicModule, HealthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
