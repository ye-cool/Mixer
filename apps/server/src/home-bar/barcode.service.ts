import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from '../recipe/brand.entity';

@Injectable()
export class BarcodeService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepo: Repository<Brand>,
  ) {}

  /**
   * 根据条形码查找品牌信息
   * 返回标准化配料名 + 品牌名，未匹配则返回 null
   */
  async lookupBarcode(barcode: string): Promise<{
    ingredientName: string;
    brandName: string;
    category: string;
  } | null> {
    const brand = await this.brandRepo.findOne({ where: { barcode } });
    if (!brand) return null;

    return {
      ingredientName: brand.ingredientName,
      brandName: brand.brandName,
      category: 'other',
    };
  }
}
