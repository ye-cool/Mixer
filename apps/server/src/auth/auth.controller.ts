import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  SendCodeDto,
  LoginByPhoneDto,
  LoginByWechatDto,
  LoginByAppleDto,
  RefreshTokenDto,
} from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('send-code')
  @HttpCode(200)
  async sendCode(@Body() dto: SendCodeDto) {
    const result = await this.authService.sendCode(dto.phone);
    return { status: 'ok', ...result };
  }

  @Post('login/phone')
  @HttpCode(200)
  async loginByPhone(@Body() dto: LoginByPhoneDto) {
    const result = await this.authService.loginByPhone(
      dto.phone,
      dto.code,
      dto.birthDate,
    );
    return { status: 'ok', data: result };
  }

  @Post('login/wechat')
  @HttpCode(200)
  async loginByWechat(@Body() dto: LoginByWechatDto) {
    const result = await this.authService.loginByWechat(dto.code, dto.birthDate);
    return { status: 'ok', data: result };
  }

  @Post('login/apple')
  @HttpCode(200)
  async loginByApple(@Body() dto: LoginByAppleDto) {
    const result = await this.authService.loginByApple(
      dto.identityToken,
      dto.birthDate,
    );
    return { status: 'ok', data: result };
  }

  @Post('refresh')
  @HttpCode(200)
  async refreshToken(@Body() dto: RefreshTokenDto) {
    const result = await this.authService.refreshAccessToken(dto.refreshToken);
    return { status: 'ok', data: result };
  }
}
