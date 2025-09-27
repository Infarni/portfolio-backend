import { Module } from "@nestjs/common";
import { UserService } from "./services/user.service";
import { SequelizeFeatureModule } from "./feature-modules/sequelize.module";
import { UserRepository } from "./repositories/user.repository";
import { HashModule } from "../hash/hash.module";
import { UserController } from "./controllers/user.controller";

@Module({
  imports: [SequelizeFeatureModule, HashModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserRepository],
})
export class UserModule {}
