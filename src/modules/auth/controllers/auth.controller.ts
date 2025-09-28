import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "../services/auth.service";
import { ITokens } from "../interfaces/tokens.interface";
import { SignInDto } from "../dto/sign-in.dto";
import { Request } from "express";
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { TokensDto } from "../dto/tokens.dto";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { SessionId } from "../decorators/session-id.decorator";
import { UserId } from "../decorators/user-id.decorator";
import { RefreshToken } from "../decorators/refresh-token.decorator";
import { EAuthSchema } from "@/common/enums/auth-schema.enum";
import { RefreshGuard } from "../guards/refresh.guard";
import { AccessGuard } from "../guards/access.guard";

const NAMESPACE = "auth";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiBody({ type: SignInDto })
  @ApiCreatedResponse({ type: TokensDto })
  @ApiUnauthorizedResponse({ type: HttpExceptionDto })
  @Post("sign-in")
  async signIn(
    @Body() dto: SignInDto,
    @Req() request: Request,
  ): Promise<ITokens> {
    return await this.authService.signIn(dto, request.ip);
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiCreatedResponse({ type: TokensDto })
  @ApiUnauthorizedResponse({ type: HttpExceptionDto })
  @Post("refresh")
  @UseGuards(RefreshGuard)
  async refresh(
    @SessionId() sessionId: number,
    @UserId() userId: number,
    @RefreshToken() refreshToken: string,
  ): Promise<ITokens> {
    const accessToken = await this.authService.generateAccessToken(
      sessionId,
      userId,
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiCreatedResponse()
  @ApiUnauthorizedResponse({ type: HttpExceptionDto })
  @Post("sign-out")
  @UseGuards(AccessGuard)
  async signOut(@SessionId() sessionId: number): Promise<void> {
    await this.authService.signOut(sessionId);
  }
}
