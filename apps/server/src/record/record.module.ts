import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MakeRecord } from './record.entity';
import { Recipe } from '../recipe/recipe.entity';
import { RecipeModule } from '../recipe/recipe.module';
import { RecordController } from './record.controller';
import { RecordService } from './record.service';
import { ShareCardService } from './share-card.service';

@Module({
  imports: [TypeOrmModule.forFeature([MakeRecord, Recipe]), RecipeModule],
  controllers: [RecordController],
  providers: [RecordService, ShareCardService],
})
export class RecordModule {}
