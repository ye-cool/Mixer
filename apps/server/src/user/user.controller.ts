import { Controller, Get, Patch, Body, UseGuards, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { SetAllergensDto } from './dto/set-allergens.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Req() req: any) {
    const user = await this.userService.findById(req.user.id);
    if (!user) {
      return { status: 'error', message: '用户不存在' };
    }
    const { phone, wechatUnionId, appleUserId, ...profile } = user;
    return { status: 'ok', data: profile };
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    await this.userService.updateProfile(req.user.id, dto);
    return { status: 'ok' };
  }

  @Patch('allergens')
  @UseGuards(JwtAuthGuard)
  async setAllergens(@Req() req: any, @Body() dto: SetAllergensDto) {
    await this.userService.setAllergens(req.user.id, dto.allergens);
    return { status: 'ok' };
  }
}
