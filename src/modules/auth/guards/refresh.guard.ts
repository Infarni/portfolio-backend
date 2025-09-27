import { ExecutionContext, Injectable } from "@nestjs/common";
import { AuthService } from "../services/auth.service";
import { BaseGuard } from "./base.guard";

@Injectable()
export class RefreshGuard extends BaseGuard {
  constructor(private readonly authService: AuthService) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const refreshToken = this.validateToken(request);

    const refreshTokenPayload = await this.authService.validateRefreshToken(
      refreshToken,
      request.ip,
    );

    request.userId = refreshTokenPayload.userId;
    request.sessionId = refreshTokenPayload.sessionId;
    request.refreshToken = refreshToken;

    return true;
  }
}
