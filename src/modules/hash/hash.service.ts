import { Injectable } from "@nestjs/common";
import { BCRYPT_SALT_ROUNDS } from "./constants/bcrypt.constants";
import * as bcrypt from "bcrypt";

@Injectable()
export class HashService {
  private readonly saltRounds = BCRYPT_SALT_ROUNDS;

  async hash(value: string): Promise<string> {
    return await bcrypt.hash(value, this.saltRounds);
  }

  async compare(value: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(value, hash);
  }
}
