import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PublicationsController } from './publications.controller';
import { PublicationsService } from './publications.service';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';

@Module({
  imports: [AuthModule],
  controllers: [PublicationsController],
  providers: [PublicationsService, OptionalJwtAuthGuard],
  exports: [PublicationsService],
})
export class PublicationsModule {}
