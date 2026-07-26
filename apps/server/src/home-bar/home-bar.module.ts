import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HomeBarItem } from './home-bar.entity';
import { Alias } from '../recipe/alias.entity';
import { Brand } from '../recipe/brand.entity';
import { HomeBarController } from './home-bar.controller';
import { HomeBarService } from './home-bar.service';
import { BarcodeService } from './barcode.service';
import { ImageRecognitionService } from './image-recognition.service';

@Module({
  imports: [TypeOrmModule.forFeature([HomeBarItem, Alias, Brand])],
  controllers: [HomeBarController],
  providers: [HomeBarService, BarcodeService, ImageRecognitionService],
  exports: [HomeBarService],
})
export class HomeBarModule {}
