import { IsNotEmpty, IsPort, IsString } from "class-validator";
import { IConfig } from "../interfaces/config.interface";

export class ConfigDto implements IConfig {
  @IsPort()
  @IsNotEmpty()
  PORT: string;

  @IsString()
  @IsNotEmpty()
  VERSION: string;

  @IsString()
  @IsNotEmpty()
  CORS_ORIGINS: string;
}
