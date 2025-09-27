import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { SessionRepository } from "../repositories/session.repository";
import { ISignIn } from "../interfaces/sign-in.interface";
import { ITokens } from "../interfaces/tokens.interface";
import { UserRepository } from "@/modules/user/repositories/user.repository";
import { EError } from "@/common/enums/errors.enum";
import { HashService } from "@/modules/hash/hash.service";
import { ITokenPayload } from "../interfaces/token-payload.interface";
import { ConfigService } from "@nestjs/config";
import { IConfig } from "@/dynamic-modules/config/interfaces/config.interface";

@Injectable()
export class AuthService {
  private readonly accessTokenSecret: string;
  private readonly accessTokenExpiresIn = "1d";

  private readonly refreshTokenSecret: string;
  private readonly refreshTokenExpiresIn = "5d";

  constructor(
    private readonly jwtService: JwtService,
    private readonly sessionRepository: SessionRepository,
    private readonly hashService: HashService,
    private readonly userRepository: UserRepository,
    configService: ConfigService<IConfig>,
  ) {
    this.accessTokenSecret = configService.get("JWT_ACCESS_TOKEN_SECRET");

    this.refreshTokenSecret = configService.get("JWT_REFRESH_TOKEN_SECRET");
  }

  async signIn(data: ISignIn, ip?: string): Promise<ITokens> {
    const user = await this.userRepository.findOne({ email: data.email });
    if (!user) {
      throw new UnauthorizedException(EError.USER_EMAIL_INVALID);
    }

    const passwordIsValid = await this.hashService.compare(
      data.password,
      user.passwordHash,
    );
    if (!passwordIsValid) {
      throw new UnauthorizedException(EError.USER_PASSWORD_INVALID);
    }

    const session = await this.sessionRepository.create({
      userId: user.id,
      ip,
    });

    const accessToken = await this.generateAccessToken(session.id, user.id);
    const refreshToken = await this.generateRefreshToken(session.id, user.id);

    return {
      accessToken,
      refreshToken,
    };
  }

  async signOut(sessionId: number): Promise<void> {
    await this.sessionRepository.deleteById(sessionId);
  }

  async validateAccessToken(
    token: string,
    ip?: string,
  ): Promise<ITokenPayload> {
    return await this.validateToken(token, this.accessTokenSecret, ip);
  }

  async validateRefreshToken(
    token: string,
    ip?: string,
  ): Promise<ITokenPayload> {
    return await this.validateToken(token, this.refreshTokenSecret, ip);
  }

  private async validateToken(
    token: string,
    secret: string,
    ip?: string,
  ): Promise<ITokenPayload> {
    let payload: ITokenPayload;
    try {
      payload = await this.jwtService.verifyAsync(token, {
        secret,
      });
    } catch {
      throw new UnauthorizedException(EError.INVALID_TOKEN);
    }

    const session = await this.sessionRepository.findById(payload.sessionId);
    if (!session) {
      throw new UnauthorizedException(EError.SESSION_NOT_EXISTS);
    }

    if (ip && ip !== session.ip) {
      throw new UnauthorizedException(EError.INVALID_IP_ADDRESS);
    }

    return payload;
  }

  async generateAccessToken(
    sessionId: number,
    userId: number,
  ): Promise<string> {
    return await this.generateToken(
      sessionId,
      userId,
      this.accessTokenSecret,
      this.accessTokenExpiresIn,
    );
  }

  private async generateRefreshToken(
    sessionId: number,
    userId: number,
  ): Promise<string> {
    return await this.generateToken(
      sessionId,
      userId,
      this.refreshTokenSecret,
      this.refreshTokenExpiresIn,
    );
  }

  private async generateToken(
    sessionId: number,
    userId: number,
    secret: string,
    expiresIn: string,
  ): Promise<string> {
    const payload: ITokenPayload = {
      sessionId,
      userId,
    };

    const token = await this.jwtService.signAsync(payload, {
      secret,
      expiresIn,
    });

    return token;
  }
}
