import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { UserRepository } from "../repositories/user.repository";
import { IUser } from "../interfaces/user.interface";
import { InjectConnection } from "@nestjs/sequelize";
import { Sequelize } from "sequelize-typescript";
import { EError } from "@/common/enums/errors.enum";
import { IUserCreate } from "../interfaces/user-create.interface";
import { HashService } from "@/modules/hash/hash.service";
import * as fs from "fs/promises";
import * as path from "path";

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectConnection() private readonly sequelize: Sequelize,
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
  ) {}

  async create(data: IUserCreate): Promise<IUser> {
    const userByEmail = await this.userRepository.findOne({
      email: data.email,
    });
    if (userByEmail) {
      throw new ConflictException(EError.USER_EMAIL_ALREADY_EXISTS);
    }

    const userByName = await this.userRepository.findOne({ name: data.name });
    if (userByName) {
      throw new ConflictException(EError.USER_NAME_ALREADY_EXISTS);
    }

    const passwordHash = await this.hashService.hash(data.password);

    const user = await this.userRepository.create({
      email: data.email,
      name: data.name,
      passwordHash,
    });

    await this.createUserDir(user.id);

    return user;
  }

  async readById(id: number): Promise<IUser> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(EError.USER_NOT_FOUND);
    }

    return user;
  }

  async deleteById(id: number): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return;
    }

    await this.removeUserDir(id);

    await this.userRepository.deleteById(id);
  }

  private async createUserDir(userId: number): Promise<void> {
    const dirPath = path.join(
      process.cwd(),
      "media",
      "users",
      userId.toString(),
    );

    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  private async removeUserDir(userId: number): Promise<void> {
    const dirPath = path.join(
      process.cwd(),
      "media",
      "users",
      userId.toString(),
    );

    try {
      await fs.access(dirPath);
    } catch {
      await fs.rmdir(dirPath, { recursive: true });
    }
  }
}
