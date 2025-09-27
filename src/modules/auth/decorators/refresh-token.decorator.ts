import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";

export const RefreshToken = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    const payload = request.refreshToken;
    if (!payload) {
      throw new UnauthorizedException();
    }

    return payload;
  },
);
