import { ExecutionContext, Injectable } from "@nestjs/common";
import { AuthService } from "../services/auth.service";
import { BaseGuard } from "./base.guard";

@Injectable()
export class AccessGuard extends BaseGuard {
  constructor(private readonly authService: AuthService) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const accessToken = this.validateToken(request);

    const accessTokenPayload = await this.authService.validateAccessToken(
      accessToken,
      request.ip,
    );

    request.userId = accessTokenPayload.userId;
    request.sessionId = accessTokenPayload.sessionId;

    return true;
  }
}
