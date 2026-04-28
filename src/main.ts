import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { globalValidationPipe } from './common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);
  const port = config.get<number>('app.port') ?? 3001;
  const prefix = config.get<string>('app.apiPrefix') ?? 'api';
  const origins = config.get<string[]>('app.corsOrigins') ?? ['*'];
  const isDev = config.get<string>('app.nodeEnv') !== 'production';

  app.setGlobalPrefix(prefix);

  app.enableCors({
    origin: origins.includes('*') ? '*' : origins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(globalValidationPipe);

  // Swagger — hanya aktif di non-production
  if (isDev) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('SISTRO API')
      .setDescription(
        'Dokumentasi REST API untuk sistem SISTRO (Sistem Informasi Transportasi).\n\n' +
        '**Cara login:**\n' +
        '1. Gunakan endpoint `POST /api/auth/login`\n' +
        '2. Copy nilai `access_token` dari response\n' +
        '3. Klik tombol **Authorize** di atas dan masukkan token\n',
      )
      .setVersion('2.0.0')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Masukkan JWT token yang didapat dari POST /api/auth/login',
        },
        'JWT',
      )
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

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, document, {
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
