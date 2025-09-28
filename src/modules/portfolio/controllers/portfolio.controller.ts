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
import { PortfolioService } from "../services/portfolio.service";
import { PortfolioCreateDto } from "../dto/portfolio-create.dto";
import { plainToInstance } from "class-transformer";
import { PortfolioReadDto } from "../dto/portfolio-read.dto";
import { UserId } from "@/modules/auth/decorators/user-id.decorator";
import { AccessGuard } from "@/modules/auth/guards/access.guard";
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
import { EAuthSchema } from "@/common/enums/auth-schema.enum";
import { HttpExceptionDto } from "@/common/dto/http-exception.dto";
import { PortfolioOwnGuard } from "../guards/portfolio-own.guard";
import { PortfolioExistsGuard } from "../guards/portfolio-exists.guard";
import { PortfolioImageService } from "../services/portfolio-image.service";
import { PortfolioImageCommentService } from "../services/portfolio-image-comment.service";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  PORTFOLIO_IMAGE_FILE_MAX_SIZE,
  PORTFOLIO_IMAGE_FILE_MIME_TYPES,
  PORTFOLIO_IMAGE_FILE_EXTENSIONS_ERROR,
} from "../constants/portfolio-image-file.constants";
import { PortfolioImageCreateDto } from "../dto/portfolio-image-create.dto";
import { PortfolioImageReadDto } from "../dto/portfolio-image-read.dto";
import { IPortfolioImageRead } from "../interfaces/portfolio/image/read.interface";
import { PaginationRequestDto } from "@/common/dto/pagionation-request.dto";
import { PortfolioImageExistsGuard } from "../guards/portfolio-image-exists.guard";
import { PortfolioImageOwnGuard } from "../guards/portfolio-image-own.guard";
import { IPortfolioRead } from "../interfaces/portfolio/read.interface";
import { PortfolioImageCommentCreateDto } from "../dto/portfolio-image-comment-create.dto";
import { IPortfolioImageCommentRead } from "../interfaces/portfolio/image/comment/read.interface";
import { PortfolioImageCommentReadDto } from "../dto/portfolio-image-comment-read.dto";
import { PortfolioImageCommentExistsGuard } from "../guards/portfolio-image-comment-exists.guard";
import { PortfolioImageCommentOwnGuard } from "../guards/portfolio-image-comment-own.guard";

const NAMESPACE = "portfolio";

@ApiTags(NAMESPACE)
@Controller(NAMESPACE)
export class PortfolioController {
  constructor(
    private readonly portfolioService: PortfolioService,
    private readonly portfolioImageService: PortfolioImageService,
    private readonly portfolioImageCommentService: PortfolioImageCommentService,
  ) {}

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
  @Post("images/:portfolioId")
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
  async createImage(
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
  @ApiBody({ type: PortfolioImageCommentCreateDto })
  @ApiCreatedResponse({ type: PortfolioImageCommentReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Post("images/:portfolioImageId/comment")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard)
  async createImageComment(
    @Body() dto: PortfolioImageCommentCreateDto,
    @Param("portfolioImageId", new ParseIntPipe()) portfolioImageId: number,
    @UserId() userId: number,
  ): Promise<IPortfolioImageCommentRead> {
    const comment = await this.portfolioImageCommentService.create(
      dto,
      portfolioImageId,
      userId,
    );

    return plainToInstance(PortfolioImageCommentReadDto, comment, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: PortfolioReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get(":portfolioId")
  @UseGuards(AccessGuard, PortfolioExistsGuard)
  async getImageByPortfolioId(
    @Param("portfolioId", new ParseIntPipe()) id: number,
  ): Promise<IPortfolioRead> {
    const portfolio = await this.portfolioService.readById(id);

    return plainToInstance(PortfolioReadDto, portfolio, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: [PortfolioImageReadDto] })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @Get("images/feed")
  @UseGuards(AccessGuard)
  async getImagesFeed(
    @Query() query: PaginationRequestDto,
  ): Promise<IPortfolioImageRead[]> {
    const portfolioImages = await this.portfolioImageService.readAll(query);

    return plainToInstance(PortfolioImageReadDto, portfolioImages, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: PortfolioImageReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get("images/:portfolioImageId")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard)
  async getImageById(
    @Param("portfolioImageId", new ParseIntPipe()) id: number,
  ): Promise<IPortfolioImageRead> {
    const portfolioImage = await this.portfolioImageService.readById(id);

    return plainToInstance(PortfolioImageReadDto, portfolioImage, {
      excludeExtraneousValues: true,
    });
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiOkResponse({ type: PortfolioImageCommentReadDto })
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @Get("images/:portfolioImageId/comments")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard)
  async getCommentsByPortfolioImageId(
    @Param("portfolioImageId", new ParseIntPipe()) portfolioImageId: number,
    @Query() query: PaginationRequestDto,
  ): Promise<IPortfolioImageCommentRead[]> {
    const comments =
      await this.portfolioImageCommentService.readByPortfolioImageId(
        portfolioImageId,
        query,
      );

    return plainToInstance(PortfolioImageCommentReadDto, comments, {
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

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiNoContentResponse()
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @ApiForbiddenResponse({ type: HttpExceptionDto })
  @Delete("images/:portfolioImageId")
  @UseGuards(AccessGuard, PortfolioImageExistsGuard, PortfolioImageOwnGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteImageById(
    @Param("portfolioImageId", new ParseIntPipe()) id: number,
  ): Promise<void> {
    return await this.portfolioImageService.deleteById(id);
  }

  @ApiBearerAuth(EAuthSchema.BEARER)
  @ApiBadRequestResponse({ type: HttpExceptionDto })
  @ApiNotFoundResponse({ type: HttpExceptionDto })
  @ApiForbiddenResponse({ type: HttpExceptionDto })
  @Delete("images/_/comments/:portfolioImageCommentId")
  @UseGuards(
    AccessGuard,
    PortfolioImageCommentExistsGuard,
    PortfolioImageCommentOwnGuard,
  )
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteImageCommentById(
    @Param("portfolioImageCommentId", new ParseIntPipe()) id: number,
  ): Promise<void> {
    await this.portfolioImageCommentService.deleteById(id);
  }
}
