import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { RecordService } from './record.service';
import { ShareCardService } from './share-card.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('records')
@UseGuards(JwtAuthGuard)
export class RecordController {
  constructor(
    private readonly recordService: RecordService,
    private readonly shareCardService: ShareCardService,
  ) {}

  @Post()
  async create(@Req() req: any, @Body() body: any) {
    const record = await this.recordService.create(req.user.id, body);
    return { status: 'ok', data: record };
  }

  @Get()
  async list(@Req() req: any, @Query('page') page = '1', @Query('limit') limit = '20') {
    const result = await this.recordService.findByUser(req.user.id, parseInt(page), parseInt(limit));
    return { status: 'ok', data: result };
  }

  @Get('stats')
  async stats(@Req() req: any) {
    const stats = await this.recordService.getUserStats(req.user.id);
    return { status: 'ok', data: stats };
  }

  @Patch(':id')
  async update(@Req() req: any, @Param('id') id: string, @Body() body: any) {
    const record = await this.recordService.update(req.user.id, id, body);
    return { status: 'ok', data: record };
  }

  @Get(':id/share-card')
  async shareCard(@Param('id') id: string) {
    const data = await this.shareCardService.generateShareData(id);
    return { status: 'ok', data };
  }
}
