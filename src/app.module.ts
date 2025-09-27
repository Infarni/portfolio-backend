import { Module } from "@nestjs/common";
import { HealthModule } from "./modules/health/health.module";
import { ConfigDynamicModule } from "./dynamic-modules/config/config.module";
import { SequelizeDynamicModule } from "./dynamic-modules/sequelize/sequelize.module";
import { HashModule } from "./modules/hash/hash.module";
import { UserModule } from "./modules/user/user.module";
import { AuthModule } from "./modules/auth/auth.module";
import { PortfolioModule } from "./modules/portfolio/portfolio.module";

@Module({
  imports: [
    ConfigDynamicModule,
    SequelizeDynamicModule,
    HealthModule,
    HashModule,
    UserModule,
    AuthModule,
    PortfolioModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
