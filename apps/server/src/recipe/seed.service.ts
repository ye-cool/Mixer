import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe } from './recipe.entity';
import { Ingredient } from './ingredient.entity';
import { Step } from './step.entity';
import { Alias } from './alias.entity';
import { Brand } from './brand.entity';
import { User } from '../user/user.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
    @InjectRepository(Ingredient)
    private readonly ingredientRepo: Repository<Ingredient>,
    @InjectRepository(Step)
    private readonly stepRepo: Repository<Step>,
    @InjectRepository(Alias)
    private readonly aliasRepo: Repository<Alias>,
    @InjectRepository(Brand)
    private readonly brandRepo: Repository<Brand>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  /**
   * 种子数据：基础别名 + 经典配方
   * 在生产环境通过脚本调用：npm run seed
   */
  async seed() {
    await this.seedAliases();
    await this.seedBrands();
    await this.seedRecipes();
    console.log('[Seed] All seed data loaded.');
  }

  private async seedAliases() {
    const existing = await this.aliasRepo.count();
    if (existing > 0) {
      console.log(`[Seed] ${existing} aliases exist, skipping.`);
      return;
    }

    const aliases: Array<{ ingredientName: string; alias: string; locale: string }> = [
      // 金酒 Gin
      { ingredientName: 'Gin', alias: '金酒', locale: 'zh-CN' },
      { ingredientName: 'Gin', alias: '琴酒', locale: 'zh-TW' },
      { ingredientName: 'Gin', alias: '毡酒', locale: 'zh-CN' },
      { ingredientName: 'Gin', alias: '杜松子酒', locale: 'zh-CN' },
      // 伏特加 Vodka
      { ingredientName: 'Vodka', alias: '伏特加', locale: 'zh-CN' },
      // 朗姆 Rum
      { ingredientName: 'Rum', alias: '朗姆酒', locale: 'zh-CN' },
      { ingredientName: 'Rum', alias: '兰姆酒', locale: 'zh-TW' },
      { ingredientName: 'Rum', alias: '蔗酒', locale: 'zh-CN' },
      // 威士忌 Whiskey
      { ingredientName: 'Whiskey', alias: '威士忌', locale: 'zh-CN' },
      { ingredientName: 'Whiskey', alias: '威士忌酒', locale: 'zh-TW' },
      // 白兰地 Brandy
      { ingredientName: 'Brandy', alias: '白兰地', locale: 'zh-CN' },
      // 龙舌兰 Tequila
      { ingredientName: 'Tequila', alias: '龙舌兰酒', locale: 'zh-CN' },
      { ingredientName: 'Tequila', alias: '特基拉', locale: 'zh-CN' },
      // 利口酒
      { ingredientName: 'Cointreau', alias: '君度', locale: 'zh-CN' },
      { ingredientName: 'Cointreau', alias: '橙皮利口酒', locale: 'zh-CN' },
      { ingredientName: 'Triple Sec', alias: '橙味利口酒', locale: 'zh-CN' },
      { ingredientName: 'Triple Sec', alias: '白橙皮酒', locale: 'zh-TW' },
      { ingredientName: 'Kahlua', alias: '甘露咖啡', locale: 'zh-CN' },
      { ingredientName: 'Kahlua', alias: '咖啡利口酒', locale: 'zh-CN' },
      { ingredientName: 'Baileys', alias: '百利甜', locale: 'zh-CN' },
      { ingredientName: 'Baileys', alias: '百利甜酒', locale: 'zh-CN' },
      { ingredientName: 'Campari', alias: '金巴利', locale: 'zh-CN' },
      { ingredientName: 'Vermouth', alias: '味美思', locale: 'zh-CN' },
      { ingredientName: 'Vermouth', alias: '苦艾酒', locale: 'zh-CN' },
      // 果汁与糖浆
      { ingredientName: 'Lemon Juice', alias: '柠檬汁', locale: 'zh-CN' },
      { ingredientName: 'Lime Juice', alias: '青柠汁', locale: 'zh-CN' },
      { ingredientName: 'Simple Syrup', alias: '糖浆', locale: 'zh-CN' },
      { ingredientName: 'Simple Syrup', alias: '单糖浆', locale: 'zh-CN' },
      { ingredientName: 'Grenadine', alias: '红石榴糖浆', locale: 'zh-CN' },
      { ingredientName: 'Soda Water', alias: '苏打水', locale: 'zh-CN' },
      { ingredientName: 'Tonic Water', alias: '汤力水', locale: 'zh-CN' },
      { ingredientName: 'Ginger Beer', alias: '干姜水', locale: 'zh-CN' },
      { ingredientName: 'Cranberry Juice', alias: '蔓越莓汁', locale: 'zh-CN' },
      { ingredientName: 'Orange Juice', alias: '橙汁', locale: 'zh-CN' },
      { ingredientName: 'Pineapple Juice', alias: '菠萝汁', locale: 'zh-CN' },
      { ingredientName: 'Mint', alias: '薄荷', locale: 'zh-CN' },
      { ingredientName: 'Mint', alias: '薄荷叶', locale: 'zh-CN' },
      { ingredientName: 'Egg White', alias: '蛋清', locale: 'zh-CN' },
      { ingredientName: 'Egg White', alias: '蛋白', locale: 'zh-CN' },
      { ingredientName: 'Angostura Bitters', alias: '安哥斯特拉苦精', locale: 'zh-CN' },
      { ingredientName: 'Angostura Bitters', alias: '苦精', locale: 'zh-CN' },
      { ingredientName: 'Coconut Cream', alias: '椰浆', locale: 'zh-CN' },
      { ingredientName: 'Heavy Cream', alias: '重奶油', locale: 'zh-CN' },
    ];

    for (const a of aliases) {
      await this.aliasRepo.save(this.aliasRepo.create(a));
    }
    console.log(`[Seed] ${aliases.length} aliases inserted.`);
  }

  private async seedBrands() {
    const existing = await this.brandRepo.count();
    if (existing > 0) {
      console.log(`[Seed] ${existing} brands exist, skipping.`);
      return;
    }

    const brands: Array<{ ingredientName: string; brandName: string; barcode: string | null }> = [
      { ingredientName: 'Gin', brandName: 'Tanqueray 添加利金酒', barcode: '5000281010199' },
      { ingredientName: 'Gin', brandName: 'Bombay Sapphire 孟买蓝宝石', barcode: null },
      { ingredientName: 'Gin', brandName: "Hendrick's 亨利爵士", barcode: null },
      { ingredientName: 'Vodka', brandName: 'Absolut Vodka 绝对伏特加', barcode: null },
      { ingredientName: 'Vodka', brandName: 'Smirnoff 斯米诺伏特加', barcode: null },
      { ingredientName: 'Rum', brandName: 'Bacardi 百加得白朗姆', barcode: null },
      { ingredientName: 'Rum', brandName: "Captain Morgan 摩根船长", barcode: null },
      { ingredientName: 'Whiskey', brandName: 'Jack Daniels 杰克丹尼', barcode: null },
      { ingredientName: 'Whiskey', brandName: 'Jameson 尊美醇', barcode: null },
      { ingredientName: 'Tequila', brandName: 'Jose Cuervo 豪帅快活', barcode: null },
      { ingredientName: 'Cointreau', brandName: 'Cointreau 君度橙酒', barcode: null },
      { ingredientName: 'Campari', brandName: 'Campari 金巴利', barcode: null },
      { ingredientName: 'Baileys', brandName: 'Baileys 百利甜酒', barcode: null },
    ];

    for (const b of brands) {
      await this.brandRepo.save(this.brandRepo.create(b));
    }
    console.log(`[Seed] ${brands.length} brands inserted.`);
  }

  private async seedRecipes() {
    const existing = await this.recipeRepo.count();
    if (existing > 0) {
      console.log(`[Seed] ${existing} recipes exist, skipping.`);
      return;
    }

    // 查找或创建系统用户作为配方作者
    let systemUser = await this.userRepo.findOne({ where: { phone: '00000000000' } });
    if (!systemUser) {
      systemUser = this.userRepo.create({
        phone: '00000000000',
        nickname: 'Mixer 配方库',
        birthDate: '2000-01-01',
      });
      await this.userRepo.save(systemUser);
    }

    const recipes = [
      {
        recipe: {
          name: '金菲士 Gin Fizz',
          description: '经典清爽长饮，金酒与柠檬汁的完美结合，气泡充沛适合夏日饮用。',
          difficulty: 'easy' as const,
          glassType: 'highball',
          tasteProfile: ['sour'],
          alcoholFeel: 'light' as const,
          sceneTags: ['summer_cool'],
          budgetLevel: 'low' as const,
          status: 'published' as const,
          creatorId: systemUser.id,
        },
        ingredients: [
          { name: 'Gin', category: 'base_spirit', amountMl: 45, unit: 'ml', abvPercent: 40 },
          { name: 'Lemon Juice', category: 'mixer', amountMl: 30, unit: 'ml' },
          { name: 'Simple Syrup', category: 'mixer', amountMl: 15, unit: 'ml' },
          { name: 'Soda Water', category: 'mixer', amountMl: 60, unit: 'ml' },
        ],
        steps: [
          { instruction: '将金酒、柠檬汁、糖浆倒入雪克壶中', equipmentNeeded: ['雪克壶 Shaker'], equipmentSubstitute: '可用带盖密封杯替代' },
          { instruction: '加入冰块，用力摇晃 15 秒', durationSeconds: 15, failurePoints: '摇晃不足会导致酒体分层不均' },
          { instruction: '滤入装有冰块的高球杯中', equipmentNeeded: ['滤冰器 Strainer'] },
          { instruction: '缓缓注入苏打水，轻轻搅拌', failurePoints: '倒入过猛会损失气泡' },
          { instruction: '柠檬片装饰杯口即可', equipmentNeeded: [] },
        ],
      },
      {
        recipe: {
          name: '莫吉托 Mojito',
          description: '古巴经典，薄荷清香与青柠酸爽交融，朗姆酒的风味在碎冰中绽放。',
          difficulty: 'easy' as const,
          glassType: 'highball',
          tasteProfile: ['sweet', 'sour'],
          alcoholFeel: 'light' as const,
          sceneTags: ['summer_cool', 'party'],
          budgetLevel: 'low' as const,
          status: 'published' as const,
          creatorId: systemUser.id,
        },
        ingredients: [
          { name: 'Rum', category: 'base_spirit', amountMl: 50, unit: 'ml', abvPercent: 40 },
          { name: 'Lime Juice', category: 'mixer', amountMl: 20, unit: 'ml' },
          { name: 'Simple Syrup', category: 'mixer', amountMl: 15, unit: 'ml' },
          { name: 'Mint', category: 'garnish', amountMl: 0, unit: 'ml', allergenTags: [] },
          { name: 'Soda Water', category: 'mixer', amountMl: 60, unit: 'ml' },
        ],
        steps: [
          { instruction: '在高球杯中放入薄荷叶和糖浆，轻轻捣压', equipmentNeeded: ['捣棒 Muddler'], equipmentSubstitute: '可用木勺柄替代', failurePoints: '捣压过重会释放薄荷苦味' },
          { instruction: '加入青柠汁和朗姆酒，搅拌均匀' },
          { instruction: '加入碎冰至杯子 2/3 处' },
          { instruction: '注入苏打水，轻轻提拉搅拌', failurePoints: '搅拌过度会破坏薄荷香气分层' },
          { instruction: '薄荷枝与青柠角装饰', equipmentNeeded: [] },
        ],
      },
      {
        recipe: {
          name: '威士忌酸 Whiskey Sour',
          description: '酸甜平衡的经典调酒，威士忌的醇厚与柠檬的清爽相得益彰。',
          difficulty: 'medium' as const,
          glassType: 'rocks',
          tasteProfile: ['sour', 'sweet'],
          alcoholFeel: 'medium' as const,
          sceneTags: ['date', 'solo'],
          budgetLevel: 'medium' as const,
          status: 'published' as const,
          creatorId: systemUser.id,
        },
        ingredients: [
          { name: 'Whiskey', category: 'base_spirit', amountMl: 60, unit: 'ml', abvPercent: 40 },
          { name: 'Lemon Juice', category: 'mixer', amountMl: 30, unit: 'ml' },
          { name: 'Simple Syrup', category: 'mixer', amountMl: 15, unit: 'ml' },
          { name: 'Egg White', category: 'other', amountMl: 15, unit: 'ml', allergenTags: ['egg'], isOptional: true, nonAlcoholicSubstitute: null },
          { name: 'Angostura Bitters', category: 'other', amountMl: 1, unit: 'dash' },
        ],
        steps: [
          { instruction: '将所有配料倒入雪克壶中，不加冰先干摇 10 秒（乳化蛋清）', durationSeconds: 10, equipmentNeeded: ['雪克壶 Shaker'], failurePoints: '蛋清未充分乳化会导致口感粗糙' },
          { instruction: '加入冰块，再摇 15 秒', durationSeconds: 15, failurePoints: '二次摇晃不足会导致温度不均' },
          { instruction: '滤入加冰的古典杯中' },
          { instruction: '滴入 2-3 滴苦精于泡沫表面', equipmentNeeded: [] },
          { instruction: '柠檬皮扭花装饰', equipmentNeeded: [] },
        ],
      },
    ];

    for (const { recipe, ingredients, steps } of recipes) {
      const saved = await this.recipeRepo.save(this.recipeRepo.create(recipe));
      for (const ing of ingredients) {
        await this.ingredientRepo.save(this.ingredientRepo.create({ ...ing, recipeId: saved.id }));
      }
      for (let i = 0; i < steps.length; i++) {
        await this.stepRepo.save(
          this.stepRepo.create({ ...steps[i], recipeId: saved.id, stepNumber: i + 1 }),
        );
      }
    }
    console.log(`[Seed] ${recipes.length} recipes inserted.`);
  }
}
