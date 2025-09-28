import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  getSchemaPath,
} from "@nestjs/swagger";
import { PortfolioImageService } from "../services/portfolio-image.service";
import { PortfolioImageCreateDto } from "../dto/portfolio-image-create.dto";
import { IPortfolioImageRead } from "../interfaces/portfolio-image-read.interface";
import { EAuthSchema } from "@/common/enums/auth-schema.enum";
import { PortfolioImageReadDto } from "../dto/portfolio-image-read.dto";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { AccessGuard } from "@/modules/auth/guards/access.guard";
import { PortfolioExistsGuard } from "../guards/portfolio-exists.guard";
import { PortfolioOwnGuard } from "../guards/portfolio-own.guard";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  PORTFOLIO_IMAGE_FILE_MIME_TYPES,
  PORTFOLIO_IMAGE_FILE_EXTENSIONS_ERROR,
  PORTFOLIO_IMAGE_FILE_MAX_SIZE,
} from "../constants/portfolio-image-file.constants";
import { plainToInstance } from "class-transformer";
import { PortfolioImageExistsGuard } from "../guards/portfolio-image-exists.guard";
import { PaginationRequestDto } from "@/common/dto/pagionation-request.dto";
import { PortfolioImageOwnGuard } from "../guards/portfolio-image-own.guard";

const NAMESPACE = "portfolio-image";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class PortfolioImageController {
  constructor(private readonly portfolioImageService: PortfolioImageService) {}

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiConsumes("multipart/form-data")
  @ApiExtraModels(PortfolioImageCreateDto)
  @ApiBody({
    schema: {
      allOf: [
        { $ref: getSchemaPath(PortfolioImageCreateDto) },
        {
          type: "object",
          properties: {
            image: { type: "string", format: "binary" },
          },
          required: ["image"],
        },
      ],
    },
  })
  @ApiCreatedResponse({ type: PortfolioImageReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiForbiddenResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Post(":portfolioId")
  @UseGuards(AccessGuard, PortfolioExistsGuard, PortfolioOwnGuard)
  @UseInterceptors(
    FileInterceptor("image", {
      limits: {
        fileSize: PORTFOLIO_IMAGE_FILE_MAX_SIZE,
      },
      fileFilter: (_req, file, callback) => {
        if (!PORTFOLIO_IMAGE_FILE_MIME_TYPES.includes(file.mimetype)) {
          return callback(
            new BadRequestException(PORTFOLIO_IMAGE_FILE_EXTENSIONS_ERROR),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  async create(
    @Body() dto: PortfolioImageCreateDto,
    @Param("portfolioId", new ParseIntPipe()) portfolioId: number,
    @UploadedFile() image: Express.Multer.File,
  ): Promise<IPortfolioImageRead> {
    const portfolioImage = await this.portfolioImageService.create(
      dto,
      portfolioId,
      image.mimetype.split("/")[1],
      image.buffer,
    );

    return plainToInstance(PortfolioImageReadDto, portfolioImage, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: [PortfolioImageReadDto] })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @Get("/feed")
  @UseGuards(AccessGuard)
  async getByFeed(
    @Query() query: PaginationRequestDto,
  ): Promise<IPortfolioImageRead[]> {
    const portfolioImages = await this.portfolioImageService.readAll(query);

    return plainToInstance(PortfolioImageReadDto, portfolioImages, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: [PortfolioImageReadDto] })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get("/by-portfolio-id/:portfolioId")
  @UseGuards(AccessGuard, PortfolioExistsGuard)
  async getByPortfolioId(
    @Param("portfolioId", new ParseIntPipe()) portfolioId: number,
    @Query() query: PaginationRequestDto,
  ): Promise<IPortfolioImageRead[]> {
    const portfolioImages = await this.portfolioImageService.readByPortfolioId(
      portfolioId,
      query,
    );

    return plainToInstance(PortfolioImageReadDto, portfolioImages, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: PortfolioImageReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get(":portfolioImageId")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard)
  async getById(
    @Param("portfolioImageId", new ParseIntPipe()) id: number,
  ): Promise<IPortfolioImageRead> {
    const portfolioImage = await this.portfolioImageService.readById(id);

    return plainToInstance(PortfolioImageReadDto, portfolioImage, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiNoContentResponse()
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Delete(":portfolioImageId")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard, PortfolioImageOwnGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteById(
    @Param("portfolioImageId", new ParseIntPipe()) id: number,
  ): Promise<void> {
    return await this.portfolioImageService.deleteById(id);
  }
}
