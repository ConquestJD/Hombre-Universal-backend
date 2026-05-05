import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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

export class CreatePublicationDto {
  @ApiProperty()
  @IsString()
  @MinLength(2)
  title: string;

  @ApiPropertyOptional({
    description: 'URL slug; generated from title when omitted',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  slug?: string;

  @ApiProperty({ enum: PublicationType })
  @IsEnum(PublicationType)
  type: PublicationType;

  @ApiProperty()
  @IsString()
  @MinLength(10)
  excerpt: string;

  @ApiProperty()
  @IsString()
  @MinLength(1)
  content: string;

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

  @ApiPropertyOptional({
    description: 'Main file URL for LIBRETTO (e.g. PDF). Ignored for other types.',
  })
  @ValidateIf((o: CreatePublicationDto) => o.type === PublicationType.LIBRETTO)
  @IsOptional()
  @IsUrl({ require_tld: false })
  fileUrl?: string;

  @ApiPropertyOptional()
  @ValidateIf((o: CreatePublicationDto) => o.type === PublicationType.LIBRETTO)
  @IsOptional()
  @IsString()
  @MaxLength(255)
  fileName?: string;

  @ApiPropertyOptional()
  @ValidateIf((o: CreatePublicationDto) => o.type === PublicationType.LIBRETTO)
  @IsOptional()
  @IsString()
  @MaxLength(120)
  fileType?: string;

  @ApiPropertyOptional()
  @ValidateIf((o: CreatePublicationDto) => o.type === PublicationType.LIBRETTO)
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100_000)
  pageCount?: number;
}
