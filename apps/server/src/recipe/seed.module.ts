import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from './recipe.entity';
import { Ingredient } from './ingredient.entity';
import { Step } from './step.entity';
import { Alias } from './alias.entity';
import { Brand } from './brand.entity';
import { User } from '../user/user.entity';
import { SeedService } from './seed.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cs: ConfigService) => ({
        type: 'postgres',
        host: cs.get('DB_HOST', 'localhost'),
        port: cs.get('DB_PORT', 5432),
        username: cs.get('DB_USERNAME', 'mixer_dev'),
        password: cs.get('DB_PASSWORD', 'mixer_dev'),
        database: cs.get('DB_DATABASE', 'mixer_dev'),
        entities: [Recipe, Ingredient, Step, Alias, Brand, User],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([Recipe, Ingredient, Step, Alias, Brand, User]),
  ],
  providers: [SeedService],
})
export class SeedModule {}
