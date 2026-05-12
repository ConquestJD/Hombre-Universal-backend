import { Module } from '@nestjs/common';
import { ParamitasController } from './paramitas.controller';
import { ParamitasService } from './paramitas.service';

@Module({
  controllers: [ParamitasController],
  providers: [ParamitasService],
  exports: [ParamitasService],
})
export class ParamitasModule {}
