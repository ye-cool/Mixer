import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { RecommendService, RecommendFilter } from './recommend.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('recommend')
@UseGuards(JwtAuthGuard)
export class RecommendController {
  constructor(private readonly recommendService: RecommendService) {}

  @Get('options')
  getOptions() {
    return { status: 'ok', data: this.recommendService.getFilterOptions() };
  }

  @Post('filter')
  async filter(@Body() filters: RecommendFilter) {
    const recipes = await this.recommendService.recommend(filters);
    return { status: 'ok', data: recipes };
  }
}
