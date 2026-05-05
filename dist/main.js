"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const path_1 = require("path");
const app_module_1 = require("./app.module");
const prisma_client_exception_filter_1 = require("./common/filters/prisma-client-exception.filter");
function assertCriticalEnv() {
    const missing = ['JWT_SECRET', 'DATABASE_URL'].filter((key) => !process.env[key]?.trim());
    if (missing.length === 0) {
        return;
    }
    console.error('\n[Hombre Universal] Faltan variables de entorno:\n', missing.map((k) => `  • ${k}`).join('\n'), '\n\nRailway: entra en el servicio **Node/Web** (no en Postgres) → pestaña Variables.\n' +
        'Crea cada variable con el nombre exacto de arriba. Guarda y vuelve a desplegar.\n' +
        'Si el Start Command es manual, debe ser solo `npm run start` (sin `nest start` antiguo).\n');
    process.exit(1);
}
async function bootstrap() {
    assertCriticalEnv();
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    app.useGlobalFilters(new prisma_client_exception_filter_1.PrismaClientExceptionFilter());
    app.useStaticAssets((0, path_1.join)(process.cwd(), 'uploads'), { prefix: '/uploads/' });
    app.enableCors({
        origin: config.get('FRONTEND_URL', 'http://localhost:4200'),
        credentials: true,
    });
    const swagger = new swagger_1.DocumentBuilder()
        .setTitle('Hombre Universal API')
        .setDescription('Backend for the Hombre Universal editorial site — Nicanor Huaman Naula.')
        .setVersion('1.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'JWT access token',
        in: 'header',
    }, 'access-token')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swagger);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = parseInt(String(config.get('PORT') ?? '3000'), 10);
    await app.listen(port);
}
bootstrap();
//# sourceMappingURL=main.js.map