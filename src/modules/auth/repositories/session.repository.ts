import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { SessionModel } from "../models/session.model";
import { ISessionRepoCreate } from "../interfaces/session-repo-create.interface";
import { ISession } from "../interfaces/session.interface";

@Injectable()
export class SessionRepository {
  constructor(
    @InjectModel(SessionModel)
    private readonly sessionModel: typeof SessionModel,
  ) {}

  async create(data: ISessionRepoCreate): Promise<ISession> {
    const session = await this.sessionModel.create({
      ...data,
      updatedAt: new Date(),
      createdAt: new Date(),
    });

    return session;
  }

  async findById(id: number): Promise<ISession | null> {
    return await this.sessionModel.findByPk(id);
  }

  async deleteById(id: number): Promise<void> {
    await this.sessionModel.destroy({
      where: { id },
    });
  }
}
