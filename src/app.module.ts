import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { CommentsModule } from './comments/comments.module';
import { CommonModule } from './common/common.module';
import { ParamitasModule } from './paramitas/paramitas.module';
import { PrismaModule } from './prisma/prisma.module';
import { PublicationsModule } from './publications/publications.module';
import { UploadsModule } from './uploads/uploads.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Variables vienen de process.env (.env cargado al inicio en main.ts vía dotenv/config).
      ignoreEnvFile: true,
    }),
    CommonModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    PublicationsModule,
    CommentsModule,
    ParamitasModule,
    UploadsModule,
  ],
})
export class AppModule {}
