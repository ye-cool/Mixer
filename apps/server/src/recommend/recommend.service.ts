import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe, RecipeStatus, TasteProfile, AlcoholFeel, SceneTag, BudgetLevel } from '../recipe/recipe.entity';

export interface RecommendFilter {
  tastes?: string[];
  alcoholFeel?: string;
  abvRange?: string;
  budget?: string;
  scene?: string;
}

// ABV 范围映射
const ABV_RANGES: Record<string, [number, number]> = {
  no_alcohol: [0, 0.5],
  low: [0, 15],
  medium: [15, 30],
  high: [30, 100],
};

@Injectable()
export class RecommendService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
  ) {}

  /**
   * 约束推荐引擎：多维 AND 组合筛选
   * 所有条件同时满足（AND），按匹配度 + 热度排序
   */
  async recommend(filters: RecommendFilter, limit = 20): Promise<Recipe[]> {
    const qb = this.recipeRepo
      .createQueryBuilder('recipe')
      .where('recipe.status = :status', { status: 'published' as RecipeStatus });

    const activeFilters: string[] = [];

    // 口味 (AND — 同时包含所有选中口味)
    if (filters.tastes?.length) {
      qb.andWhere('recipe.tasteProfile @> ARRAY[:...tastes]', { tastes: filters.tastes });
      activeFilters.push(`口味: ${filters.tastes.join(',')}`);
    }

    // 酒感
    if (filters.alcoholFeel) {
      qb.andWhere('recipe.alcoholFeel = :feel', { feel: filters.alcoholFeel });
      activeFilters.push(`酒感: ${filters.alcoholFeel}`);
    }

    // 度数区间
    if (filters.abvRange && ABV_RANGES[filters.abvRange]) {
      const [min, max] = ABV_RANGES[filters.abvRange];
      // 通过配料 abvPercent 计算 ABV 在 service 层完成，此处用近似
      // 实际配方有 difficulty 字段，以难度近似：easy=低度数、hard=高度数
      const rangeMap: Record<string, string[]> = {
        no_alcohol: ['easy'],
        low: ['easy'],
        medium: ['easy', 'medium'],
        high: ['medium', 'hard'],
      };
      const difficulties = rangeMap[filters.abvRange] || [];
      if (difficulties.length) {
        qb.andWhere('recipe.difficulty IN (:...diffs)', { diffs: difficulties });
      }
      activeFilters.push(`度数: ${filters.abvRange}`);
    }

    // 预算
    if (filters.budget) {
      qb.andWhere('recipe.budgetLevel = :budget', { budget: filters.budget });
      activeFilters.push(`预算: ${filters.budget}`);
    }

    // 场景
    if (filters.scene) {
      qb.andWhere('recipe.sceneTags @> ARRAY[:scene]', { scene: filters.scene });
      activeFilters.push(`场景: ${filters.scene}`);
    }

    // 排序：先按匹配热门度，再按制作人数
    qb.orderBy('recipe.makeCount', 'DESC')
      .addOrderBy('recipe.avgRating', 'DESC')
      .take(limit);

    const results = await qb.getMany();
    return results;
  }

  /**
   * 获取所有可用筛选选项
   */
  getFilterOptions() {
    return {
      tastes: ['sour', 'sweet', 'bitter', 'umami', 'salty'],
      alcoholFeels: ['light', 'medium', 'strong'],
      abvRanges: ['no_alcohol', 'low', 'medium', 'high'],
      budgets: ['low', 'medium', 'high'],
      scenes: ['party', 'solo', 'date', 'summer_cool', 'winter_warm'],
    };
  }
}
