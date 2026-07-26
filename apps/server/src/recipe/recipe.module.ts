import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from './recipe.entity';
import { Ingredient } from './ingredient.entity';
import { Step } from './step.entity';
import { Alias } from './alias.entity';
import { Brand } from './brand.entity';
import { RecipeController } from './recipe.controller';
import { RecipeService } from './recipe.service';
import { RecipeSearchService } from './recipe-search.service';

@Module({
  imports: [TypeOrmModule.forFeature([Recipe, Ingredient, Step, Alias, Brand])],
  controllers: [RecipeController],
  providers: [RecipeService, RecipeSearchService],
  exports: [RecipeService, RecipeSearchService],
})
export class RecipeModule {}
