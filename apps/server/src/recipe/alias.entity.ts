import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('aliases')
@Index(['alias'])
export class Alias {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  ingredientName: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  alias: string;

  @Column({ type: 'varchar', length: 10, default: 'zh-CN' })
  locale: string;
}
