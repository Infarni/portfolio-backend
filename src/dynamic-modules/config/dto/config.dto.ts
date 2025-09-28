import { IsNotEmpty, IsPort, IsString, IsUrl } from "class-validator";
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

  @IsUrl()
  @IsNotEmpty()
  BASE_API_URL: string;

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

  @IsString()
  @IsNotEmpty()
  JWT_ACCESS_TOKEN_SECRET: string;

  @IsString()
  @IsNotEmpty()
  JWT_REFRESH_TOKEN_SECRET: string;
}
