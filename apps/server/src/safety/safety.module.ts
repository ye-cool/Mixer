import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MakeRecord } from '../record/record.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MakeRecord])],
  providers: [],
  exports: [],
})
export class SafetyModule {}
