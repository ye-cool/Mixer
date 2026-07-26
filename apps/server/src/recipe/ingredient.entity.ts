import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Recipe } from './recipe.entity';

export type IngredientCategory = 'base_spirit' | 'liqueur' | 'mixer' | 'garnish' | 'other';

@Entity('ingredients')
export class Ingredient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Recipe, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'recipeId' })
  recipe: Recipe;

  @Column({ type: 'uuid' })
  recipeId: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 30, default: 'other' })
  category: IngredientCategory;

  @Column({ type: 'float' })
  amountMl: number;

  @Column({ type: 'varchar', length: 20, default: 'ml' })
  unit: string;

  @Column({ type: 'float', nullable: true })
  abvPercent: number | null;

  @Column({ type: 'boolean', default: false })
  isOptional: boolean;

  @Column({ type: 'simple-array', nullable: true })
  allergenTags: string[];

  @Column({ type: 'varchar', length: 200, nullable: true })
  nonAlcoholicSubstitute: string | null;
}
