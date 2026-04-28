import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export default registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'mssql',
    host: process.env.DB_HOST || '192.168.188.29',
    port: parseInt(process.env.DB_PORT || '7869', 10),
    database: process.env.DB_NAME || 'SISTRODEV',
    username: process.env.DB_USER || 'sistro',
    password: process.env.DB_PASS || 'Si$tr0@Pupuk1!',
    entities: [__dirname + '/../database/entities/*.entity{.ts,.js}'],
    synchronize: false,
    options: {
      encrypt: false,
      trustServerCertificate: true,
      enableArithAbort: true,
      connectTimeout: 30000,
    },
  }),
);
