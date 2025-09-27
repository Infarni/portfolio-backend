import { JwtModule } from "@nestjs/jwt";

export const JwtDynamicModule = JwtModule.register({
  global: true,
});
