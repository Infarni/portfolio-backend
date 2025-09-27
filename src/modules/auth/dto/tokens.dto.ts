import { ApiProperty } from "@nestjs/swagger";
import { ITokens } from "../interfaces/tokens.interface";

export class TokensDto implements ITokens {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;
}
