import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Recipe } from './recipe.entity';

@Entity('steps')
export class Step {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Recipe, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'recipeId' })
  recipe: Recipe;

  @Column({ type: 'uuid' })
  recipeId: string;

  @Column({ type: 'int' })
  stepNumber: number;

  @Column({ type: 'text' })
  instruction: string;

  @Column({ type: 'varchar', length: 512, nullable: true })
  imageUrl: string | null;

  @Column({ type: 'int', nullable: true })
  durationSeconds: number | null;

  @Column({ type: 'simple-array', nullable: true })
  equipmentNeeded: string[];

  @Column({ type: 'varchar', length: 512, nullable: true })
  equipmentSubstitute: string | null;

  @Column({ type: 'text', nullable: true })
  failurePoints: string | null;

  @Column({ type: 'boolean', default: false })
  isOptional: boolean;
}
