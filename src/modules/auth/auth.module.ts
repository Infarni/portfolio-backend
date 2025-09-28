import { Global, Module } from "@nestjs/common";
import { AuthController } from "./controllers/auth.controller";
import { AuthService } from "./services/auth.service";
import { JwtDynamicModule } from "./dynamic-modules/jwt.module";
import { SessionRepository } from "./repositories/session.repository";
import { UserModule } from "../user/user.module";
import { HashModule } from "../hash/hash.module";
import { SequelizeDynamicModule } from "./dynamic-modules/sequelize.module";
import { AccessGuard } from "./guards/access.guard";

@Global()
@Module({
  imports: [JwtDynamicModule, SequelizeDynamicModule, UserModule, HashModule],
  controllers: [AuthController],
  providers: [AuthService, SessionRepository, AccessGuard],
  exports: [AccessGuard, AuthService],
})
export class AuthModule {}
