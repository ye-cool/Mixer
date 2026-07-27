import { Entity, PrimaryColumn, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity('follows')
@Index(['followerId', 'followingId'], { unique: true })
export class Follow {
  @PrimaryColumn('uuid')
  followerId: string;

  @PrimaryColumn('uuid')
  followingId: string;

  @CreateDateColumn()
  createdAt: string;
}

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid') @Index() recipeId: string;
  @Column('uuid') userId: string;
  @Column('text') content: string;
  @Column({ type: 'varchar', length: 512, nullable: true }) imageUrl: string | null;
  @Column({ type: 'varchar', length: 36, nullable: true }) parentId: string | null;
  @Column({ default: false }) isHidden: boolean;
  @Column({ default: 0 }) reportCount: number;
  @CreateDateColumn() createdAt: string;
}

@Entity('challenges')
export class Challenge {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column() title: string;
  @Column('text') description: string;
  @Column({ type: 'varchar', length: 512, nullable: true }) coverImageUrl: string | null;
  @Column() startDate: string;
  @Column() endDate: string;
  @Column({ default: 'active' }) status: string;
  @Column('simple-array', { nullable: true }) recipeIds: string[];
  @CreateDateColumn() createdAt: string;
}

@Entity('challenge_entries')
@Index(['challengeId', 'userId'])
export class ChallengeEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid') challengeId: string;
  @Column('uuid') userId: string;
  @Column('uuid') recordId: string;
  @CreateDateColumn() createdAt: string;
}
