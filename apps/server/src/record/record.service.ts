import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MakeRecord } from './record.entity';
import { RecipeService } from '../recipe/recipe.service';

@Injectable()
export class RecordService {
  constructor(
    @InjectRepository(MakeRecord)
    private readonly recordRepo: Repository<MakeRecord>,
    private readonly recipeService: RecipeService,
  ) {}

  async create(userId: string, data: {
    recipeId: string; rating: number; photos?: string[];
    substitutions?: Array<{ original: string; used: string }>;
    notes?: string; isPublic?: boolean;
  }): Promise<MakeRecord> {
    // 更新配方评分统计
    if (data.rating > 0) {
      await this.recipeService.updateRating(data.recipeId, data.rating);
    }
    await this.recipeService.incrementMakeCount(data.recipeId);

    const record = this.recordRepo.create({ userId, ...data });
    return this.recordRepo.save(record);
  }

  async findByUser(userId: string, page = 1, limit = 20): Promise<{ items: MakeRecord[]; total: number }> {
    const [items, total] = await this.recordRepo.findAndCount({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total };
  }

  async getUserStats(userId: string): Promise<{ madeCount: number }> {
    const count = await this.recordRepo.count({ where: { userId } });
    return { madeCount: count };
  }

  async update(userId: string, id: string, data: Partial<Pick<MakeRecord, 'rating' | 'photos' | 'substitutions' | 'notes' | 'isPublic'>>): Promise<MakeRecord> {
    const record = await this.recordRepo.findOne({ where: { id, userId } });
    if (!record) throw new NotFoundException('记录不存在');
    Object.assign(record, data);
    return this.recordRepo.save(record);
  }
}
