import { ApiPropertyOptional } from '@nestjs/swagger';
import { PublicationStatus, PublicationType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class UpdatePublicationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(2)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  slug?: string;

  @ApiPropertyOptional({ enum: PublicationType })
  @IsOptional()
  @IsEnum(PublicationType)
  type?: PublicationType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(10)
  excerpt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(1)
  content?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl({ require_tld: false })
  coverImageUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(120)
  category?: string;

  @ApiPropertyOptional({ enum: PublicationStatus })
  @IsOptional()
  @IsEnum(PublicationStatus)
  status?: PublicationStatus;

  @ApiPropertyOptional()
  @ValidateIf(
    (o: UpdatePublicationDto) => o.type === undefined || o.type === PublicationType.LIBRETTO,
  )
  @IsOptional()
  @IsUrl({ require_tld: false })
  fileUrl?: string | null;

  @ApiPropertyOptional()
  @ValidateIf(
    (o: UpdatePublicationDto) => o.type === undefined || o.type === PublicationType.LIBRETTO,
  )
  @IsOptional()
  @IsString()
  @MaxLength(255)
  fileName?: string | null;

  @ApiPropertyOptional()
  @ValidateIf(
    (o: UpdatePublicationDto) => o.type === undefined || o.type === PublicationType.LIBRETTO,
  )
  @IsOptional()
  @IsString()
  @MaxLength(120)
  fileType?: string | null;

  @ApiPropertyOptional()
  @ValidateIf(
    (o: UpdatePublicationDto) => o.type === undefined || o.type === PublicationType.LIBRETTO,
  )
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100_000)
  pageCount?: number | null;
}
