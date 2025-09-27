import { SequelizeModule } from "@nestjs/sequelize";
import { SessionModel } from "../models/session.model";

export const SequelizeDynamicModule = SequelizeModule.forFeature([
  SessionModel,
]);
