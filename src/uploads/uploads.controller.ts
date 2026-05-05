import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { randomUUID } from 'crypto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UploadsService } from './uploads.service';

/** Limit admin uploads; tune for production & reverse-proxy limits. */
const imageUpload = FileInterceptor('file', {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, join(process.cwd(), 'uploads', 'covers'));
    },
    filename: (_req, file, cb) => {
      const ext = extname(file.originalname) || '.bin';
      cb(null, `${randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const pdfUpload = FileInterceptor('file', {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, join(process.cwd(), 'uploads', 'librettos'));
    },
    filename: (_req, _file, cb) => {
      cb(null, `${randomUUID()}.pdf`);
    },
  }),
  limits: { fileSize: 25 * 1024 * 1024 },
});

@ApiTags('uploads')
@Controller('uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@ApiBearerAuth('access-token')
export class UploadsController {
  constructor(private readonly uploads: UploadsService) {}

  @Post('image')
  @ApiOperation({
    summary: 'Upload cover image (admin)',
    description:
      'Stores file under `uploads/covers`. Replace disk persistence inside this flow when integrating Cloudinary or Cloudflare R2.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseInterceptors(imageUpload)
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    this.uploads.assertImageMime(file.mimetype);
    const url = this.uploads.buildPublicUrl('covers', file.filename);
    return {
      url,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    };
  }

  @Post('file')
  @ApiOperation({
    summary: 'Upload libretto PDF (admin)',
    description:
      'Stores file under `uploads/librettos`. Swap the storage engine here for R2/S3; keep returning a public URL for Publication.fileUrl.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseInterceptors(pdfUpload)
  uploadPdf(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    this.uploads.assertPdfMime(file.mimetype);
    const url = this.uploads.buildPublicUrl('librettos', file.filename);
    return {
      url,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    };
  }
}
