import { InjectModel } from "@nestjs/sequelize";
import { UserModel } from "../models/user.model";
import { Injectable, Logger } from "@nestjs/common";
import { IUserRepoCreate } from "../interfaces/user-repo-create.interface";
import { IUser } from "../interfaces/user.interface";
import { IUserRepoFind } from "../interfaces/user-repo-find.interface";

@Injectable()
export class UserRepository {
  private readonly logger: Logger = new Logger(UserRepository.name);

  constructor(
    @InjectModel(UserModel) private readonly userModel: typeof UserModel,
  ) {}

  async create(data: IUserRepoCreate): Promise<IUser> {
    const user = await this.userModel.create(
      { ...data, updatedAt: new Date(), createdAt: new Date() },
      {},
    );

    return user;
  }

  async findById(id: number): Promise<IUser | null> {
    return await this.userModel.findByPk(id);
  }

  async findOne(data: IUserRepoFind): Promise<IUser | null> {
    return await this.userModel.findOne({
      where: data,
    });
  }

  async deleteById(id: number): Promise<void> {
    await this.userModel.destroy({ where: { id } });
  }
}
