import { ApiProperty } from "@nestjs/swagger";
import { IUserRead } from "../interfaces/user-read.interface";
import { Expose } from "class-transformer";

export class UserReadDto implements IUserRead {
  @Expose()
  @ApiProperty()
  id: number;

  @Expose()
  @ApiProperty()
  email: string;

  @Expose()
  @ApiProperty()
  name: string;

  @Expose()
  @ApiProperty()
  updatedAt: Date;

  @Expose()
  @ApiProperty()
  createdAt: Date;
}
