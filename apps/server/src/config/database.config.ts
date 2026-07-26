import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getDatabaseConfig(configService: ConfigService): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', 5432),
    username: configService.get<string>('DB_USERNAME', 'mixer_dev'),
    password: configService.get<string>('DB_PASSWORD', 'mixer_dev'),
    database: configService.get<string>('DB_DATABASE', 'mixer_dev'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
    migrationsRun: configService.get<string>('DB_MIGRATIONS_RUN', 'true') === 'true',
    synchronize: configService.get<string>('NODE_ENV', 'development') === 'development',
    logging: configService.get<string>('DB_LOGGING', 'false') === 'true',
    ssl: configService.get<string>('DB_SSL', 'false') === 'true'
      ? { rejectUnauthorized: false }
      : false,
  };
}
