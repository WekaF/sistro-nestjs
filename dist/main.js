"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const validation_pipe_1 = require("./common/pipes/validation.pipe");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    const port = config.get('app.port') ?? 3001;
    const prefix = config.get('app.apiPrefix') ?? 'api';
    const origins = config.get('app.corsOrigins') ?? ['*'];
    const isDev = config.get('app.nodeEnv') !== 'production';
    app.setGlobalPrefix(prefix);
    app.enableCors({
        origin: origins.includes('*') ? '*' : origins,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useGlobalPipes(validation_pipe_1.globalValidationPipe);
    if (isDev) {
        const swaggerConfig = new swagger_1.DocumentBuilder()
            .setTitle('SISTRO API')
            .setDescription('Dokumentasi REST API untuk sistem SISTRO (Sistem Informasi Transportasi).\n\n' +
            '**Cara login:**\n' +
            '1. Gunakan endpoint `POST /api/auth/login`\n' +
            '2. Copy nilai `access_token` dari response\n' +
            '3. Klik tombol **Authorize** di atas dan masukkan token\n')
            .setVersion('2.0.0')
            .addBearerAuth({
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'Masukkan JWT token yang didapat dari POST /api/auth/login',
        }, 'JWT')
            .addTag('Auth', 'Login dan informasi user')
            .addTag('Armada', 'Manajemen kendaraan / armada')
            .addTag('Tiket', 'Manajemen tiket angkutan')
            .addTag('Antrian', 'Manajemen antrian')
            .addTag('POSTO', 'Manajemen pos tol / gate')
            .addTag('Gudang', 'Manajemen gudang & stok')
            .addTag('Kuota', 'Manajemen kuota pengiriman')
            .addTag('User', 'Manajemen user & akun')
            .addTag('Company', 'Manajemen perusahaan / transportir')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
        swagger_1.SwaggerModule.setup('docs', app, document, {
            swaggerOptions: {
                persistAuthorization: true,
                tagsSorter: 'alpha',
                operationsSorter: 'alpha',
                docExpansion: 'none',
                filter: true,
                showRequestDuration: true,
            },
            customSiteTitle: 'SISTRO API Docs',
        });
        console.log(`Swagger docs:    http://localhost:${port}/docs`);
        console.log(`Swagger JSON:    http://localhost:${port}/docs-json`);
    }
    await app.listen(port);
    console.log(`SISTRO NestJS Backend running at http://localhost:${port}/${prefix}`);
}
bootstrap();
//# sourceMappingURL=main.js.map