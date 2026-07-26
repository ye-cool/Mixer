import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from '../recipe/recipe.entity';
import { Ingredient } from '../recipe/ingredient.entity';
import { HomeBarItem } from '../home-bar/home-bar.entity';
import { MakeableController } from './makeable.controller';
import { MakeableService } from './makeable.service';

@Module({
  imports: [TypeOrmModule.forFeature([Recipe, Ingredient, HomeBarItem])],
  controllers: [MakeableController],
  providers: [MakeableService],
  exports: [MakeableService],
})
export class MakeableModule {}
