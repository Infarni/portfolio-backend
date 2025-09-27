import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";

export const SessionId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    const payload = request.sessionId;
    if (!payload) {
      throw new UnauthorizedException();
    }

    return payload;
  },
);
