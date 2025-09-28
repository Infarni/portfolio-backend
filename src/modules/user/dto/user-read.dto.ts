import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IUserRead } from "../interfaces/user/read.interface";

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
