import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { UserService } from "../services/user.service";
import { UserCreateDto } from "../dto/user-create.dto";
import { UserReadDto } from "../dto/user-read.dto";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { plainToInstance } from "class-transformer";
import { AccessGuard } from "@/modules/auth/guards/access.guard";
import { UserId } from "@/modules/auth/decorators/user-id.decorator";
import { EAuthSchema } from "@/common/enums/auth-schema.enum";
import { IUserRead } from "../interfaces/user/read.interface";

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

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: UserReadDto })
  @ApiUnauthorizedResponse({ type: HttpExceptionDto })
  @Get("me")
  @UseGuards(AccessGuard)
  async getMe(@UserId() userId: number): Promise<IUserRead> {
    const user = await this.userService.readById(userId);

    return plainToInstance(UserReadDto, user, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiNoContentResponse()
  @ApiUnauthorizedResponse({ type: HttpExceptionDto })
  @Delete("me")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AccessGuard)
  async deleteMe(@UserId() userId: number): Promise<void> {
    await this.userService.deleteById(userId);
  }
}
