import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';
import { AppModule } from './app.module';
import { PrismaClientExceptionFilter } from './common/filters/prisma-client-exception.filter';

function assertCriticalEnv(): void {
  const missing = ['JWT_SECRET', 'DATABASE_URL'].filter(
    (key) => !process.env[key]?.trim(),
  );
  if (missing.length === 0) {
    return;
  }
  console.error(
    '\n[Hombre Universal] Faltan variables de entorno:\n',
    missing.map((k) => `  • ${k}`).join('\n'),
    '\n\nRailway: entra en el servicio **Node/Web** (no en Postgres) → pestaña Variables.\n' +
      'Crea cada variable con el nombre exacto de arriba. Guarda y vuelve a desplegar.\n' +
      'Si el Start Command es manual, debe ser solo `npm run start` (sin `nest start` antiguo).\n',
  );
  process.exit(1);
}

async function bootstrap() {
  assertCriticalEnv();
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.useGlobalFilters(new PrismaClientExceptionFilter());

  app.useStaticAssets(join(process.cwd(), 'uploads'), { prefix: '/uploads/' });

  app.enableCors({
    origin: config.get<string>('FRONTEND_URL', 'http://localhost:4200'),
    credentials: true,
  });

  const swagger = new DocumentBuilder()
    .setTitle('Hombre Universal API')
    .setDescription(
      'Backend for the Hombre Universal editorial site — Nicanor Huaman Naula.',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'JWT access token',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, swagger);
  SwaggerModule.setup('api/docs', app, document);

  const port = parseInt(String(config.get('PORT') ?? '3000'), 10);
  await app.listen(port);
}
bootstrap();
