import { Body, Controller, Post } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiTags,
} from "@nestjs/swagger";
import { UserService } from "../services/user.service";
import { UserCreateDto } from "../dto/user-create.dto";
import { IUserRead } from "../interfaces/user-read.interface";
import { UserReadDto } from "../dto/user-read.dto";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { plainToInstance } from "class-transformer";

const NAMESPACE = "user";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiBody({ type: UserCreateDto })
  @ApiCreatedResponse({ type: UserReadDto })
  @ApiConflictResponse({ type: HttpExceptionDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @Post()
  async create(@Body() dto: UserCreateDto): Promise<IUserRead> {
    const user = await this.userService.create(dto);

    return plainToInstance(UserReadDto, user, {
      excludeExtraneousValues: true,
    });
  }
}
