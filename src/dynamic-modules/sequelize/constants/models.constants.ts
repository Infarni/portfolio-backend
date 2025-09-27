import { SessionModel } from "@/modules/auth/models/session.model";
import { PortfolioModel } from "@/modules/portfolio/models/portfolio.model";
import { UserModel } from "@/modules/user/models/user.model";

export const SEQUELIZE_MODELS = [UserModel, SessionModel, PortfolioModel];
