import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Alias } from '../recipe/alias.entity';
import { Brand } from '../recipe/brand.entity';

export interface RecognitionCandidate {
  ingredientName: string;
  brandName: string | null;
  confidence: number;
}

@Injectable()
export class ImageRecognitionService {
  constructor(
    @InjectRepository(Alias)
    private readonly aliasRepo: Repository<Alias>,
    @InjectRepository(Brand)
    private readonly brandRepo: Repository<Brand>,
  ) {}

  /**
   * 拍照识别酒瓶 — MVP 版本
   * 调用云端视觉 API 提取标签文本，匹配本地别名/品牌库
   * 当前为 Mock 实现，生产需对接 Google Cloud Vision / 阿里云视觉智能
   */
  async recognizeBottle(imageBase64: string): Promise<RecognitionCandidate[]> {
    // MVP: 模拟识别延迟与结果
    console.log(`[ImageRecognition] Processing image (${imageBase64.length} chars base64)`);

    // 生产环境：调用云端 API 提取文字 → 在 Alias/Brand 表中模糊匹配 → 返回候选列表
    // const labels = await this.cloudVisionApi.detectText(imageBase64);
    // return this.matchLabels(labels);

    // Mock 返回
    return [];
  }

  /**
   * 在别名和品牌库中匹配识别标签
   */
  private async matchLabels(labels: string[]): Promise<RecognitionCandidate[]> {
    const candidates: RecognitionCandidate[] = [];

    for (const label of labels) {
      // 在别名表中模糊匹配
      const aliasMatch = await this.aliasRepo.findOne({
        where: { alias: ILike(`%${label}%`) },
      });
      if (aliasMatch) {
        candidates.push({
          ingredientName: aliasMatch.ingredientName,
          brandName: null,
          confidence: 0.8,
        });
        continue;
      }

      // 在品牌表中模糊匹配
      const brandMatch = await this.brandRepo.findOne({
        where: { brandName: ILike(`%${label}%`) },
      });
      if (brandMatch) {
        candidates.push({
          ingredientName: brandMatch.ingredientName,
          brandName: brandMatch.brandName,
          confidence: 0.7,
        });
      }
    }

    return candidates.slice(0, 5);
  }
}
