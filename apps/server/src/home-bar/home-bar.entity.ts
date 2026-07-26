import {
  Entity, PrimaryGeneratedColumn, Column, Index, CreateDateColumn,
} from 'typeorm';

export type IngredientCategory = 'base_spirit' | 'liqueur' | 'mixer' | 'garnish' | 'other';
export type ItemStatus = 'available' | 'used_up';
export type ItemSource = 'search' | 'scan' | 'photo';

@Entity('home_bar_items')
@Index(['userId', 'ingredientName'], { unique: true })
export class HomeBarItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  @Index()
  userId: string;

  @Column({ type: 'varchar', length: 100 })
  ingredientName: string;

  @Column({ type: 'varchar', length: 30, default: 'other' })
  category: IngredientCategory;

  @Column({ type: 'varchar', length: 20, default: 'available' })
  status: ItemStatus;

  @Column({ type: 'varchar', length: 20, default: 'search' })
  source: ItemSource;

  @CreateDateColumn()
  addedAt: string;
}
