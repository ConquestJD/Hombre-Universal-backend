import { PartialType } from '@nestjs/swagger';
import { CreateParamitaDto } from './create-paramita.dto';

export class UpdateParamitaDto extends PartialType(CreateParamitaDto) {}
