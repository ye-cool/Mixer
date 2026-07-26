import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe, RecipeStatus } from '../recipe/recipe.entity';
import { Ingredient } from '../recipe/ingredient.entity';
import { HomeBarItem } from '../home-bar/home-bar.entity';

export type MatchStatus = 'full' | 'missing_one' | 'missing_multi';

export interface MakeableResult {
  full: Recipe[];
  missingOne: Recipe[];
  missingMulti: Recipe[];
}

export interface PurchaseRecommendation {
  ingredientName: string;
  category: string;
  unlockCount: number;
  recipeNames: string[];
}

@Injectable()
export class MakeableService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
    @InjectRepository(Ingredient)
    private readonly ingredientRepo: Repository<Ingredient>,
    @InjectRepository(HomeBarItem)
    private readonly homeBarRepo: Repository<HomeBarItem>,
  ) {}

  /**
   * 计算用户可做的配方：库存 vs 配方所需配料
   */
  async computeMakeable(userId: string): Promise<MakeableResult> {
    // 获取用户可用库存
    const barItems = await this.homeBarRepo.find({
      where: { userId, status: 'available' as any },
    });
    const owned = new Set(barItems.map((i) => i.ingredientName));

    // 获取所有已发布配方及其配料
    const recipes = await this.recipeRepo.find({
      where: { status: 'published' as RecipeStatus },
    });
    const recipeIds = recipes.map((r) => r.id);
    const allIngredients = await this.ingredientRepo.find({
      where: { recipeId: In(recipeIds) },
    });

    // 按配方分组
    const recipeIngredientMap = new Map<string, Ingredient[]>();
    for (const ing of allIngredients) {
      const list = recipeIngredientMap.get(ing.recipeId) || [];
      list.push(ing);
      recipeIngredientMap.set(ing.recipeId, list);
    }

    const full: Recipe[] = [];
    const missingOne: Recipe[] = [];
    const missingMulti: Recipe[] = [];

    for (const recipe of recipes) {
      const ingredients = recipeIngredientMap.get(recipe.id) || [];
      const required = ingredients.filter((i) => !i.isOptional).map((i) => i.name);
      const missing = required.filter((name) => !owned.has(name));

      if (missing.length === 0) {
        full.push(recipe);
      } else if (missing.length === 1) {
        missingOne.push(recipe);
      } else {
        missingMulti.push(recipe);
      }
    }

    return { full, missingOne, missingMulti };
  }

  /**
   * 购买推荐：按「新增可做配方数」排序推荐购买优先级
   */
  async computePurchaseRecommendations(userId: string, limit = 10): Promise<PurchaseRecommendation[]> {
    const { missingOne } = await this.computeMakeable(userId);
    if (missingOne.length === 0) return [];

    // 统计每个缺失配料被多少个 missingOne 配方依赖
    const ingredientStats = new Map<string, { category: string; count: number; recipeNames: string[] }>();

    for (const recipe of missingOne) {
      const ingredients = await this.ingredientRepo.find({
        where: { recipeId: recipe.id, isOptional: false },
      });
      const barItems = await this.homeBarRepo.find({
        where: { userId, status: 'available' as any },
      });
      const owned = new Set(barItems.map((i) => i.ingredientName));

      const missing = ingredients.filter((i) => !owned.has(i.name));
      if (missing.length === 1) {
        const ing = missing[0];
        const stat = ingredientStats.get(ing.name) || {
          category: ing.category,
          count: 0,
          recipeNames: [],
        };
        stat.count++;
        stat.recipeNames.push(recipe.name);
        ingredientStats.set(ing.name, stat);
      }
    }

    return Array.from(ingredientStats.entries())
      .map(([name, stat]) => ({
        ingredientName: name,
        category: stat.category,
        unlockCount: stat.count,
        recipeNames: stat.recipeNames.slice(0, 5),
      }))
      .sort((a, b) => b.unlockCount - a.unlockCount)
      .slice(0, limit);
  }
}

// helper
function In<T>(arr: T[]): T[] {
  return arr as T[];
}
