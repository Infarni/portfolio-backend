import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { SessionModel } from "../models/session.model";
import { IRepositoryOptions } from "@/common/interfaces/repository-options.interface";
import { ISessionRepoCreate } from "../interfaces/session/repo/create.interface";
import { ISession } from "../interfaces/session/session.interface";

@Injectable()
export class SessionRepository {
  constructor(
    @InjectModel(SessionModel)
    private readonly sessionModel: typeof SessionModel,
  ) {}

  async create(
    data: ISessionRepoCreate,
    options?: IRepositoryOptions,
  ): Promise<ISession> {
    const session = await this.sessionModel.create(
      {
        ...data,
        updatedAt: new Date(),
        createdAt: new Date(),
      },
      options,
    );

    return session;
  }

  async findById(
    id: number,
    options?: IRepositoryOptions,
  ): Promise<ISession | null> {
    return await this.sessionModel.findByPk(id, options);
  }

  async deleteById(id: number, options?: IRepositoryOptions): Promise<void> {
    await this.sessionModel.destroy({
      where: { id },
      ...options,
    });
  }
}
