import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('brands')
export class Brand {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  ingredientName: string;

  @Column({ type: 'varchar', length: 200 })
  brandName: string;

  @Column({ type: 'varchar', length: 30, unique: true, nullable: true })
  barcode: string | null;
}
