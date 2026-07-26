import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../user/user.entity';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type RecipeStatus = 'draft' | 'published';
export type TasteProfile = 'sour' | 'sweet' | 'bitter' | 'umami' | 'salty';
export type AlcoholFeel = 'light' | 'medium' | 'strong';
export type SceneTag = 'party' | 'solo' | 'date' | 'summer_cool' | 'winter_warm';
export type BudgetLevel = 'low' | 'medium' | 'high';

@Entity('recipes')
export class Recipe {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  imageUrl: string | null;

  @Column({ type: 'varchar', length: 20, default: 'medium' })
  difficulty: Difficulty;

  @Column({ type: 'varchar', length: 50, default: 'rocks' })
  glassType: string;

  @Column({ type: 'simple-array', nullable: true })
  tasteProfile: TasteProfile[];

  @Column({ type: 'varchar', length: 20, default: 'medium' })
  alcoholFeel: AlcoholFeel;

  @Column({ type: 'simple-array', nullable: true })
  sceneTags: SceneTag[];

  @Column({ type: 'varchar', length: 20, default: 'medium' })
  budgetLevel: BudgetLevel;

  @Column({ type: 'varchar', length: 20, default: 'draft' })
  status: RecipeStatus;

  @Column({ type: 'int', default: 0 })
  makeCount: number;

  @Column({ type: 'float', default: 0 })
  avgRating: number;

  @Column({ type: 'int', default: 0 })
  ratingCount: number;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'creatorId' })
  creator: User | null;

  @Column({ type: 'uuid', nullable: true })
  creatorId: string | null;

  @Column({ type: 'boolean', default: true })
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: string;

  @UpdateDateColumn()
  updatedAt: string;
}
