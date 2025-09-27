import { Module } from "@nestjs/common";
import { HealthModule } from "./modules/health/health.module";
import { ConfigDynamicModule } from "./dynamic-modules/config/config.module";
import { SequelizeDynamicModule } from "./dynamic-modules/sequelize/sequelize.module";
import { HashModule } from "./modules/hash/hash.module";

@Module({
  imports: [
    ConfigDynamicModule,
    SequelizeDynamicModule,
    HealthModule,
    HashModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
