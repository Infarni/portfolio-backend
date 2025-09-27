import { EError } from "@/common/enums/errors.enum";
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Request } from "express";
import { Observable } from "rxjs";

@Injectable()
export abstract class BaseGuard implements CanActivate {
  private readonly schema = "Bearer";

  abstract canActivate(
    context: ExecutionContext,
  ): Promise<boolean> | boolean | Observable<boolean>;

  protected validateToken(request: Request): string {
    const authorizationHeader = request.headers.authorization;
    if (!authorizationHeader) {
      throw new UnauthorizedException(EError.AUTHORIZATION_HEADER_MISSING);
    }

    const [schema, token] = authorizationHeader.split(" ");

    if (schema !== this.schema) {
      throw new UnauthorizedException(EError.INVALID_AUTHORIZATION_SCHEMA);
    }

    if (!token) {
      throw new UnauthorizedException(EError.MISSING_AUTHORIZATION_TOKEN);
    }

    return token;
  }
}
