import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateParamitaDto {
  @ApiProperty({
    example:
      'La reflexión puede integrarse en nuestra manera de estar en el mundo.',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(12000)
  body: string;

  @ApiPropertyOptional({ example: 'Nicanor Huamán Naula' })
  @IsOptional()
  @ValidateIf((_, v) => v !== null && v !== undefined)
  @IsString()
  @MaxLength(500)
  attribution?: string | null;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
