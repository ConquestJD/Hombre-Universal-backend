import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({
    description:
      'Identificador de la publicación: UUID, slug único o clientRef (p. ej. id del mock en Angular: "1", "3").',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(220)
  publicationId: string;

  @ApiProperty()
  @IsString()
  @MinLength(3)
  content: string;
}
