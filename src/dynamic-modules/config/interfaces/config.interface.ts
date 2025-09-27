export interface IConfig {
  PORT: string;
  VERSION: string;
  CORS_ORIGINS: string;

  POSTGRES_HOST: string;
  POSTGRES_PORT: string;
  POSTGRES_USERNAME: string;
  POSTGRES_PASSWORD: string;
  POSTGRES_DATABASE: string;
}
