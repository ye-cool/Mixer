import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Recipe, RecipeStatus } from './recipe.entity';
import { Alias } from './alias.entity';
import { Brand } from './brand.entity';

interface SearchFilters {
  category?: string;
  difficulty?: string;
  taste?: string;
  scene?: string;
}

@Injectable()
export class RecipeSearchService implements OnModuleInit {
  // 内存别名缓存：启动时加载，1 小时定期刷新
  private aliasMap = new Map<string, string>(); // alias → ingredientName
  private brandCache = new Map<string, { ingredientName: string; brandName: string }>();

  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
    @InjectRepository(Alias)
    private readonly aliasRepo: Repository<Alias>,
    @InjectRepository(Brand)
    private readonly brandRepo: Repository<Brand>,
  ) {}

  async onModuleInit() {
    await this.loadCaches();
    // 每 1 小时刷新缓存
    setInterval(() => this.loadCaches(), 60 * 60 * 1000);
  }

  private async loadCaches() {
    const aliases = await this.aliasRepo.find();
    this.aliasMap.clear();
    for (const a of aliases) {
      this.aliasMap.set(a.alias.toLowerCase(), a.ingredientName);
    }
    console.log(`[AliasCache] Loaded ${this.aliasMap.size} aliases`);

    const brands = await this.brandRepo.find();
    this.brandCache.clear();
    for (const b of brands) {
      if (b.barcode) {
        this.brandCache.set(b.barcode, {
          ingredientName: b.ingredientName,
          brandName: b.brandName,
        });
      }
    }
  }

  /**
   * 解析搜索查询中的别名
   * "琴酒" → "Gin", "君度" → "Cointreau"
   */
  resolveAlias(query: string): string {
    const resolved = this.aliasMap.get(query.toLowerCase());
    return resolved || query;
  }

  /**
   * 根据条码查找品牌信息
   */
  lookupBarcode(barcode: string): { ingredientName: string; brandName: string } | null {
    return this.brandCache.get(barcode) || null;
  }

  /**
   * 全文搜索配方：别名解析 → 配方名匹配 → 按匹配度+热度排序
   */
  async search(
    query: string,
    filters: SearchFilters,
    page: number,
    limit: number,
  ): Promise<{ items: Recipe[]; total: number }> {
    const resolvedQuery = this.resolveAlias(query);
    const qb = this.recipeRepo
      .createQueryBuilder('recipe')
      .where('recipe.status = :status', { status: 'published' as RecipeStatus });

    if (query) {
      qb.andWhere(
        '(recipe.name ILIKE :q OR recipe.description ILIKE :q)',
        { q: `%${resolvedQuery}%` },
      );
    }

    if (filters.difficulty) {
      qb.andWhere('recipe.difficulty = :difficulty', { difficulty: filters.difficulty });
    }
    if (filters.taste) {
      qb.andWhere('recipe.tasteProfile @> ARRAY[:...tastes]', { tastes: [filters.taste] });
    }
    if (filters.scene) {
      qb.andWhere('recipe.sceneTags @> ARRAY[:...scenes]', { scenes: [filters.scene] });
    }

    qb.orderBy('recipe.makeCount', 'DESC')
      .addOrderBy('recipe.avgRating', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total };
  }

  /**
   * 按配料名搜索（通过别名映射）
   */
  async searchByIngredient(
    ingredientName: string,
    page: number,
    limit: number,
  ): Promise<{ items: Recipe[]; total: number }> {
    const resolved = this.resolveAlias(ingredientName);

    const qb = this.recipeRepo
      .createQueryBuilder('recipe')
      .innerJoin('ingredients', 'ing', 'ing.recipeId = recipe.id')
      .where('recipe.status = :status', { status: 'published' as RecipeStatus })
      .andWhere('ing.name ILIKE :name', { name: `%${resolved}%` })
      .orderBy('recipe.makeCount', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total };
  }
}
