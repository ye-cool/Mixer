import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HomeBarItem, ItemStatus } from './home-bar.entity';
import { Alias } from '../recipe/alias.entity';
import { AddItemDto } from './dto/home-bar.dto';

@Injectable()
export class HomeBarService {
  constructor(
    @InjectRepository(HomeBarItem)
    private readonly itemRepo: Repository<HomeBarItem>,
    @InjectRepository(Alias)
    private readonly aliasRepo: Repository<Alias>,
  ) {}

  async getItems(userId: string): Promise<HomeBarItem[]> {
    return this.itemRepo.find({
      where: { userId },
      order: { addedAt: 'DESC' },
    });
  }

  async addItem(userId: string, dto: AddItemDto): Promise<HomeBarItem> {
    // 别名解析：用户输入 "金酒" → 映射至 "Gin"
    const resolvedName = await this.resolveIngredientName(dto.ingredientName);

    // 检查去重
    const existing = await this.itemRepo.findOne({
      where: { userId, ingredientName: resolvedName },
    });
    if (existing) {
      throw new ConflictException('该配料已在酒柜中');
    }

    const item = {
      userId,
      ingredientName: resolvedName,
      category: (dto.category || 'other') as any,
      source: (dto.source || 'search') as any,
    };
    return this.itemRepo.save(item as any) as unknown as Promise<HomeBarItem>;
  }

  async updateStatus(userId: string, itemId: string, status: ItemStatus): Promise<HomeBarItem> {
    const item = await this.itemRepo.findOne({ where: { id: itemId, userId } });
    if (!item) throw new NotFoundException('酒柜条目不存在');
    item.status = status;
    return this.itemRepo.save(item);
  }

  async deleteItem(userId: string, itemId: string): Promise<void> {
    const item = await this.itemRepo.findOne({ where: { id: itemId, userId } });
    if (!item) throw new NotFoundException('酒柜条目不存在');
    await this.itemRepo.remove(item);
  }

  async getAvailableIngredients(userId: string): Promise<string[]> {
    const items = await this.itemRepo.find({
      where: { userId, status: 'available' as ItemStatus },
    });
    return items.map((i) => i.ingredientName);
  }

  /**
   * 解析配料别名：输入中文名 → 标准英文名
   */
  private async resolveIngredientName(input: string): Promise<string> {
    const alias = await this.aliasRepo.findOne({
      where: { alias: input },
    });
    return alias ? alias.ingredientName : input;
  }
}
