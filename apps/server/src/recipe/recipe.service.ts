import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe, RecipeStatus } from './recipe.entity';
import { Ingredient, IngredientCategory } from './ingredient.entity';
import { Step } from './step.entity';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipeService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
    @InjectRepository(Ingredient)
    private readonly ingredientRepo: Repository<Ingredient>,
    @InjectRepository(Step)
    private readonly stepRepo: Repository<Step>,
  ) {}

  async create(userId: string, dto: CreateRecipeDto): Promise<Recipe> {
    const saved = await this.recipeRepo.save({
      name: dto.name,
      description: dto.description,
      imageUrl: dto.imageUrl,
      difficulty: dto.difficulty || 'easy',
      glassType: dto.glassType || 'rocks',
      tasteProfile: dto.tasteProfile || [],
      alcoholFeel: dto.alcoholFeel || 'medium',
      sceneTags: dto.sceneTags || [],
      budgetLevel: dto.budgetLevel || 'medium',
      status: (dto.status || 'draft') as RecipeStatus,
      creatorId: userId,
    } as any);

    if (dto.ingredients?.length) {
      const ingredients = dto.ingredients.map((ing) => ({
        name: ing.name,
        category: (ing.category || 'other') as IngredientCategory,
        amountMl: ing.amountMl,
        unit: ing.unit || 'ml',
        abvPercent: ing.abvPercent,
        isOptional: ing.isOptional || false,
        allergenTags: ing.allergenTags || [],
        nonAlcoholicSubstitute: ing.nonAlcoholicSubstitute,
        recipeId: saved.id,
      }));
      await this.ingredientRepo.save(ingredients as any);
    }

    if (dto.steps?.length) {
      const steps = dto.steps.map((step, i) => ({
        instruction: step.instruction,
        imageUrl: step.imageUrl,
        durationSeconds: step.durationSeconds,
        equipmentNeeded: step.equipmentNeeded || [],
        equipmentSubstitute: step.equipmentSubstitute,
        failurePoints: step.failurePoints,
        isOptional: step.isOptional || false,
        recipeId: saved.id,
        stepNumber: i + 1,
      }));
      await this.stepRepo.save(steps as any);
    }

    return this.findById(saved.id);
  }

  async findById(id: string): Promise<Recipe> {
    const recipe = await this.recipeRepo.findOne({ where: { id } });
    if (!recipe) throw new NotFoundException('配方不存在');
    return recipe;
  }

  async findDetail(id: string): Promise<{ recipe: Recipe; ingredients: Ingredient[]; steps: Step[] }> {
    const recipe = await this.findById(id);
    const [ingredients, steps] = await Promise.all([
      this.ingredientRepo.find({ where: { recipeId: id } }),
      this.stepRepo.find({ where: { recipeId: id }, order: { stepNumber: 'ASC' } }),
    ]);
    return { recipe, ingredients, steps };
  }

  async findPublished(page: number, limit: number): Promise<{ items: Recipe[]; total: number }> {
    const [items, total] = await this.recipeRepo.findAndCount({
      where: { status: 'published' as RecipeStatus },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total };
  }

  async update(userId: string, id: string, dto: UpdateRecipeDto): Promise<Recipe> {
    const recipe = await this.findById(id);
    if (recipe.creatorId !== userId) {
      throw new ForbiddenException('只能编辑自己的配方');
    }

    const { ingredients, steps, ...recipeData } = dto;
    await this.recipeRepo.update(id, recipeData as any);

    if (ingredients) {
      await this.ingredientRepo.delete({ recipeId: id });
      const newIngredients = ingredients.map((ing) => ({
        name: ing.name,
        category: (ing.category || 'other') as IngredientCategory,
        amountMl: ing.amountMl,
        unit: ing.unit || 'ml',
        abvPercent: ing.abvPercent,
        isOptional: ing.isOptional || false,
        allergenTags: ing.allergenTags || [],
        nonAlcoholicSubstitute: ing.nonAlcoholicSubstitute,
        recipeId: id,
      }));
      await this.ingredientRepo.save(newIngredients as any);
    }

    if (steps) {
      await this.stepRepo.delete({ recipeId: id });
      const newSteps = steps.map((step, i) => ({
        instruction: step.instruction,
        imageUrl: step.imageUrl,
        durationSeconds: step.durationSeconds,
        equipmentNeeded: step.equipmentNeeded || [],
        equipmentSubstitute: step.equipmentSubstitute,
        failurePoints: step.failurePoints,
        isOptional: step.isOptional || false,
        recipeId: id,
        stepNumber: i + 1,
      }));
      await this.stepRepo.save(newSteps as any);
    }

    return this.findById(id);
  }

  async delete(userId: string, id: string): Promise<void> {
    const recipe = await this.findById(id);
    if (recipe.creatorId !== userId) {
      throw new ForbiddenException('只能删除自己的配方');
    }
    await this.recipeRepo.delete(id);
  }

  async incrementMakeCount(id: string): Promise<void> {
    await this.recipeRepo.increment({ id }, 'makeCount', 1);
  }

  async updateRating(id: string, newRating: number): Promise<void> {
    const recipe = await this.findById(id);
    const totalRating = recipe.avgRating * recipe.ratingCount + newRating;
    const newCount = recipe.ratingCount + 1;
    await this.recipeRepo.update(id, {
      avgRating: Math.round((totalRating / newCount) * 10) / 10,
      ratingCount: newCount,
    } as any);
  }
}
