import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { MakeableService } from './makeable.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('makeable')
@UseGuards(JwtAuthGuard)
export class MakeableController {
  constructor(private readonly makeableService: MakeableService) {}

  @Get()
  async getMakeable(@Req() req: any) {
    const result = await this.makeableService.computeMakeable(req.user.id);
    return { status: 'ok', data: result };
  }

  @Get('purchase-recommendations')
  async getPurchaseRecommendations(@Req() req: any, @Query('limit') limit = '10') {
    const result = await this.makeableService.computePurchaseRecommendations(
      req.user.id,
      parseInt(limit, 10),
    );
    return { status: 'ok', data: result };
  }
}
