import { SequelizeModule } from "@nestjs/sequelize";
import { UserModel } from "../models/user.model";

export const SequelizeFeatureModule = SequelizeModule.forFeature([UserModel]);
