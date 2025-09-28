import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from "class-validator";
import {
  USER_NAME_MAX_LENGTH,
  USER_NAME_MAX_LENGTH_ERROR,
  USER_NAME_MIN_LENGTH,
  USER_NAME_MIN_LENGTH_ERROR,
  USER_NAME_PATTERN,
  USER_NAME_PATTERN_ERROR,
} from "../constants/name.constants";
import {
  USER_PASSWORD_MAX_LENGTH,
  USER_PASSWORD_MAX_LENGTH_ERROR,
  USER_PASSWORD_MIN_LENGTH,
  USER_PASSWORD_MIN_LENGTH_ERROR,
  USER_PASSWORD_PATTERN,
  USER_PASSWORD_PATTERN_ERROR,
} from "../constants/password.constants";
import { IUserCreate } from "../interfaces/user/create.interface";

export class UserCreateDto implements IUserCreate {
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    pattern: USER_NAME_PATTERN.source,
    minLength: USER_NAME_MIN_LENGTH,
    maxLength: USER_NAME_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(USER_NAME_PATTERN, { message: USER_NAME_PATTERN_ERROR })
  @MinLength(USER_NAME_MIN_LENGTH, { message: USER_NAME_MIN_LENGTH_ERROR })
  @MaxLength(USER_NAME_MAX_LENGTH, { message: USER_NAME_MAX_LENGTH_ERROR })
  name: string;

  @ApiProperty({
    pattern: USER_PASSWORD_PATTERN.source,
    minLength: USER_PASSWORD_MIN_LENGTH,
    maxLength: USER_PASSWORD_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(USER_PASSWORD_PATTERN, { message: USER_PASSWORD_PATTERN_ERROR })
  @MinLength(USER_PASSWORD_MIN_LENGTH, {
    message: USER_PASSWORD_MIN_LENGTH_ERROR,
  })
  @MaxLength(USER_PASSWORD_MAX_LENGTH, {
    message: USER_PASSWORD_MAX_LENGTH_ERROR,
  })
  password: string;
}
