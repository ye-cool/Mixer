import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from '../recipe/recipe.entity';
import { RecommendController } from './recommend.controller';
import { RecommendService } from './recommend.service';

@Module({
  imports: [TypeOrmModule.forFeature([Recipe])],
  controllers: [RecommendController],
  providers: [RecommendService],
})
export class RecommendModule {}
