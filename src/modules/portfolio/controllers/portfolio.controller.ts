import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { PortfolioService } from "../services/portfolio.service";
import { PortfolioCreateDto } from "../dto/portfolio-create.dto";
import { IPortfolioRead } from "../interfaces/portfolio-read.interface";
import { plainToInstance } from "class-transformer";
import { PortfolioReadDto } from "../dto/portfolio-read.dto";
import { UserId } from "@/modules/auth/decorators/user-id.decorator";
import { AccessGuard } from "@/modules/auth/guards/access.guard";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from "@nestjs/swagger";
import { EAuthSchema } from "@/common/enums/auth-schema.enum";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { PortfolioOwnGuard } from "../guards/portfolio-own.guard";
import { PortfolioExistsGuard } from "../guards/portfolio-exists.guard";

const NAMESPACE = "portfolio";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiBody({ type: PortfolioCreateDto })
  @ApiCreatedResponse({ type: PortfolioReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @Post()
  @UseGuards(AccessGuard)
  async create(
    @Body() dto: PortfolioCreateDto,
    @UserId() userId: number,
  ): Promise<IPortfolioRead> {
    const portfolio = await this.portfolioService.create(dto, userId);

    return plainToInstance(PortfolioReadDto, portfolio, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: PortfolioReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get(":portfolioId")
  @UseGuards(AccessGuard, PortfolioExistsGuard)
  async getById(
    @Param("portfolioId", new ParseIntPipe()) id: number,
  ): Promise<IPortfolioRead> {
    const portfolio = await this.portfolioService.readById(id);

    return plainToInstance(PortfolioReadDto, portfolio, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiNoContentResponse()
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Delete(":portfolioId")
  @UseGuards(AccessGuard, PortfolioExistsGuard, PortfolioOwnGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteById(
    @Param("portfolioId", new ParseIntPipe()) id: number,
  ): Promise<void> {
    await this.portfolioService.deleteById(id);
  }
}
