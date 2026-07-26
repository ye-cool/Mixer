import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 20, unique: true, nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', length: 64, unique: true, nullable: true })
  wechatUnionId: string | null;

  @Column({ type: 'varchar', length: 256, unique: true, nullable: true })
  appleUserId: string | null;

  @Column({ type: 'varchar', length: 50 })
  nickname: string;

  @Column({ type: 'varchar', length: 512, nullable: true })
  avatarUrl: string | null;

  @Column({ type: 'date' })
  birthDate: string;

  @Column({ type: 'boolean', default: false })
  isCreatorVerified: boolean;

  @Column({ type: 'simple-array', nullable: true })
  allergens: string[] | null;

  @CreateDateColumn()
  createdAt: string;

  @UpdateDateColumn()
  updatedAt: string;
}
