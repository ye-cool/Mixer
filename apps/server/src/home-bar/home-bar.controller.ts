import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { HomeBarService } from './home-bar.service';
import { BarcodeService } from './barcode.service';
import { ImageRecognitionService } from './image-recognition.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { AddItemDto, UpdateStatusDto } from './dto/home-bar.dto';

@Controller('home-bar')
@UseGuards(JwtAuthGuard)
export class HomeBarController {
  constructor(
    private readonly homeBarService: HomeBarService,
    private readonly barcodeService: BarcodeService,
    private readonly imageService: ImageRecognitionService,
  ) {}

  @Get()
  async getItems(@Req() req: any) {
    const items = await this.homeBarService.getItems(req.user.id);
    return { status: 'ok', data: items };
  }

  @Post('items')
  async addItem(@Req() req: any, @Body() dto: AddItemDto) {
    const item = await this.homeBarService.addItem(req.user.id, dto);
    return { status: 'ok', data: item };
  }

  @Patch('items/:id')
  async updateStatus(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateStatusDto) {
    const item = await this.homeBarService.updateStatus(req.user.id, id, dto.status);
    return { status: 'ok', data: item };
  }

  @Delete('items/:id')
  async deleteItem(@Req() req: any, @Param('id') id: string) {
    await this.homeBarService.deleteItem(req.user.id, id);
    return { status: 'ok' };
  }

  @Get('barcode/:barcode')
  async lookupBarcode(@Param('barcode') barcode: string) {
    const result = await this.barcodeService.lookupBarcode(barcode);
    return { status: 'ok', data: result };
  }

  @Post('recognize')
  async recognize(@Body() body: { imageBase64: string }) {
    const candidates = await this.imageService.recognizeBottle(body.imageBase64);
    return { status: 'ok', data: candidates };
  }
}
