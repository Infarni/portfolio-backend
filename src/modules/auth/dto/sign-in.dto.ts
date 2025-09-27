import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { ISignIn } from "../interfaces/sign-in.interface";
import { ApiProperty } from "@nestjs/swagger";

export class SignInDto implements ISignIn {
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;
}
