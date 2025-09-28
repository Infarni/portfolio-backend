import { InjectModel } from "@nestjs/sequelize";
import { UserModel } from "../models/user.model";
import { Injectable } from "@nestjs/common";
import { IRepositoryOptions } from "@/common/interfaces/repository-options.interface";
import { IUserRepoCreate } from "../interfaces/user/repo/create.interface";
import { IUser } from "../interfaces/user/user.interface";
import { IUserRepoFind } from "../interfaces/user/repo/find.interface";

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(UserModel) private readonly userModel: typeof UserModel,
  ) {}

  async create(
    data: IUserRepoCreate,
    options?: IRepositoryOptions,
  ): Promise<IUser> {
    const user = await this.userModel.create(
      { ...data, updatedAt: new Date(), createdAt: new Date() },
      options,
    );

    return user;
  }

  async findById(
    id: number,
    options?: IRepositoryOptions,
  ): Promise<IUser | null> {
    return await this.userModel.findByPk(id, options);
  }

  async findOne(
    data: IUserRepoFind,
    options?: IRepositoryOptions,
  ): Promise<IUser | null> {
    return await this.userModel.findOne({
      where: data,
      ...options,
    });
  }

  async deleteById(id: number, options?: IRepositoryOptions): Promise<void> {
    await this.userModel.destroy({ where: { id }, ...options });
  }
}
