import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MakeRecord } from './record.entity';
import { Recipe } from '../recipe/recipe.entity';

@Injectable()
export class ShareCardService {
  constructor(
    @InjectRepository(MakeRecord)
    private readonly recordRepo: Repository<MakeRecord>,
    @InjectRepository(Recipe)
    private readonly recipeRepo: Repository<Recipe>,
  ) {}

  /**
   * 生成分享卡数据 — MVP 返回结构化数据
   * 生产环境可使用 sharp 合成 1080×1920 卡片图片
   */
  async generateShareData(recordId: string): Promise<{
    recipeName: string;
    rating: number;
    photoUrl: string | null;
    message: string;
  }> {
    const record = await this.recordRepo.findOne({ where: { id: recordId } });
    if (!record) throw new Error('记录不存在');

    const recipe = await this.recipeRepo.findOne({ where: { id: record.recipeId } });
    if (!recipe) throw new Error('配方不存在');

    return {
      recipeName: recipe.name,
      rating: record.rating,
      photoUrl: record.photos?.[0] || recipe.imageUrl,
      message: `我用 Mixer 制作了「${recipe.name}」${record.rating > 0 ? `，给了 ${record.rating} 星` : ''}！`,
    };
  }
}
