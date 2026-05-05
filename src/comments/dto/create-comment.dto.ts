import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, MinLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty()
  @IsUUID()
  publicationId: string;

  @ApiProperty()
  @IsString()
  @MinLength(3)
  content: string;
}
