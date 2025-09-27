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

  @IsString()
  @IsNotEmpty()
  POSTGRES_HOST: string;

  @IsPort()
  @IsNotEmpty()
  POSTGRES_PORT: string;

  @IsString()
  @IsNotEmpty()
  POSTGRES_USERNAME: string;

  @IsString()
  @IsNotEmpty()
  POSTGRES_PASSWORD: string;

  @IsString()
  @IsNotEmpty()
  POSTGRES_DATABASE: string;
}
