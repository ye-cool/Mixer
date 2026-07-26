import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { RecipeModule } from './recipe/recipe.module';
import { HomeBarModule } from './home-bar/home-bar.module';
import { MakeableModule } from './makeable/makeable.module';
import { RecommendModule } from './recommend/recommend.module';
import { RecordModule } from './record/record.module';
import { SocialModule } from './social/social.module';
import { SafetyModule } from './safety/safety.module';
import { getDatabaseConfig } from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getDatabaseConfig(configService),
    }),
    UserModule,
    AuthModule,
    RecipeModule,
    HomeBarModule,
    MakeableModule,
    RecommendModule,
    RecordModule,
    SocialModule,
    SafetyModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
