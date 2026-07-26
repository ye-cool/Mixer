import { Controller, Get, Post, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { SocialService } from './social.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class SocialController {
  constructor(private readonly social: SocialService) {}

  @Post('follow/:userId')
  async follow(@Req() req: any, @Param('userId') userId: string) {
    await this.social.follow(req.user.id, userId);
    return { status: 'ok' };
  }

  @Delete('follow/:userId')
  async unfollow(@Req() req: any, @Param('userId') userId: string) {
    await this.social.unfollow(req.user.id, userId);
    return { status: 'ok' };
  }

  @Post('recipes/:recipeId/comments')
  async addComment(@Req() req: any, @Param('recipeId') recipeId: string, @Body() body: any) {
    const comment = await this.social.addComment({ ...body, recipeId, userId: req.user.id });
    return { status: 'ok', data: comment };
  }

  @Get('recipes/:recipeId/comments')
  async getComments(@Param('recipeId') recipeId: string, @Query('page') page = '1') {
    const result = await this.social.getComments(recipeId, parseInt(page));
    return { status: 'ok', data: result };
  }

  @Post('comments/:id/report')
  async report(@Param('id') id: string) {
    await this.social.reportComment(id);
    return { status: 'ok' };
  }

  @Get('challenges')
  async getChallenges() {
    const challenges = await this.social.getActiveChallenges();
    return { status: 'ok', data: challenges };
  }

  @Get('challenges/:id')
  async getChallenge(@Param('id') id: string) {
    const data = await this.social.getChallengeDetail(id);
    return { status: 'ok', data };
  }

  @Post('challenges/:id/join')
  async joinChallenge(@Req() req: any, @Param('id') id: string, @Body() body: { recordId: string }) {
    await this.social.joinChallenge(req.user.id, id, body.recordId);
    return { status: 'ok' };
  }
}
