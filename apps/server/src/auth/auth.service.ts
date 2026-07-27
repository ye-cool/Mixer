import { Injectable, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../user/user.service';
import { User } from '../user/user.entity';
import { validateAge } from './age-validator';
import * as crypto from 'crypto';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  // 内存缓存用作 MVP 验证码存储（后续迁移到 Redis）
  private smsCache = new Map<string, { code: string; expiresAt: number }>();
  private cooldownCache = new Map<string, number>();

  constructor(
    private readonly userService: UserService,
    private readonly configService: ConfigService,
  ) {}

  // ==================== 验证码 ====================

  async sendCode(phone: string): Promise<{ cooldown: number; code?: string }> {
    const now = Date.now();
    const cooldownEnd = this.cooldownCache.get(phone);
    if (cooldownEnd && now < cooldownEnd) {
      return { cooldown: Math.ceil((cooldownEnd - now) / 1000) };
    }

    const code = crypto.randomInt(100000, 999999).toString();
    const expiresAt = now + 5 * 60 * 1000; // 5 分钟过期

    this.smsCache.set(phone, { code, expiresAt });
    this.cooldownCache.set(phone, now + 60 * 1000); // 60 秒冷却

    // MVP: 开发环境直接返回验证码，生产环境对接 SMS API
    if (this.configService.get('NODE_ENV') !== 'production') {
      console.log(`[SMS] Verification code for ${phone}: ${code} (dev mode — returned in response)`);
      return { cooldown: 60, code };
    }

    console.log(`[SMS] Verification code for ${phone}: ${code}`);
    return { cooldown: 60 };
  }

  // ==================== 手机号登录 ====================

  async loginByPhone(phone: string, code: string, birthDate: string): Promise<AuthResult> {
    // 验证年龄
    this.checkAge(birthDate);

    // 验证码校验
    const cached = this.smsCache.get(phone);
    if (!cached || Date.now() > cached.expiresAt) {
      throw new UnauthorizedException('验证码已过期');
    }
    if (cached.code !== code) {
      throw new UnauthorizedException('验证码错误');
    }
    this.smsCache.delete(phone);

    // 查找或创建用户
    let user = await this.userService.findByPhone(phone);
    const isNewUser = !user;

    if (!user) {
      const nickname = `调酒师${phone.slice(-4)}`;
      user = await this.userService.createUser({ phone, nickname, birthDate });
    }

    return this.buildAuthResult(user, isNewUser);
  }

  // ==================== 微信登录 ====================

  async loginByWechat(code: string, birthDate: string): Promise<AuthResult> {
    this.checkAge(birthDate);

    // MVP: 模拟微信 OAuth（生产环境对接微信开放平台 API）
    const mockUnionId = `wx_mock_${code.slice(0, 8)}`;
    console.log(`[WeChat] Mock OAuth for code ${code} → unionId: ${mockUnionId}`);

    let user = await this.userService.findByWechatUnionId(mockUnionId);
    const isNewUser = !user;

    if (!user) {
      const nickname = `微信用户${code.slice(-4)}`;
      user = await this.userService.createUser({
        wechatUnionId: mockUnionId,
        nickname,
        birthDate,
      });
    }

    return this.buildAuthResult(user, isNewUser);
  }

  // ==================== Apple 登录 ====================

  async loginByApple(identityToken: string, birthDate: string): Promise<AuthResult> {
    this.checkAge(birthDate);

    // MVP: 模拟 Apple ID 验证（生产环境验证 JWT + Apple 公钥）
    let appleUserId: string;
    try {
      const decoded: any = jwt.decode(identityToken);
      appleUserId = decoded?.sub || `apple_mock_${identityToken.slice(0, 8)}`;
    } catch {
      appleUserId = `apple_mock_${identityToken.slice(0, 8)}`;
    }
    console.log(`[Apple] Mock verify for token → userId: ${appleUserId}`);

    let user = await this.userService.findByAppleUserId(appleUserId);
    const isNewUser = !user;

    if (!user) {
      const nickname = '苹果用户';
      user = await this.userService.createUser({
        appleUserId,
        nickname,
        birthDate,
      });
    }

    return this.buildAuthResult(user, isNewUser);
  }

  // ==================== Token 刷新 ====================

  async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string }> {
    const secret = this.configService.get<string>('JWT_SECRET', 'dev-secret');
    try {
      const payload = jwt.verify(refreshToken, secret) as { sub: string; type: string };
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('令牌类型错误');
      }
      const accessToken = this.signAccessToken(payload.sub);
      return { accessToken };
    } catch (err: any) {
      if (err instanceof UnauthorizedException) throw err;
      throw new UnauthorizedException('刷新令牌无效或已过期');
    }
  }

  // ==================== 内部方法 ====================

  private checkAge(birthDate: string): void {
    try {
      validateAge(birthDate);
    } catch (err: any) {
      if (err.message?.startsWith('AGE_RESTRICTED')) {
        throw new ForbiddenException(err.message.replace('AGE_RESTRICTED: ', ''));
      }
      throw err;
    }
  }

  private signAccessToken(userId: string): string {
    const secret = this.configService.get<string>('JWT_SECRET', 'dev-secret');
    const ttl = parseInt(this.configService.get<string>('JWT_ACCESS_TTL', '900'), 10);
    return jwt.sign({ sub: userId, type: 'access' }, secret, { expiresIn: ttl });
  }

  private signRefreshToken(userId: string): string {
    const secret = this.configService.get<string>('JWT_SECRET', 'dev-secret');
    const ttl = parseInt(this.configService.get<string>('JWT_REFRESH_TTL', '604800'), 10);
    return jwt.sign({ sub: userId, type: 'refresh' }, secret, { expiresIn: ttl });
  }

  private buildAuthResult(user: User, isNewUser: boolean): AuthResult {
    return {
      accessToken: this.signAccessToken(user.id),
      refreshToken: this.signRefreshToken(user.id),
      isNewUser,
      user: {
        id: user.id,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl,
        birthDate: user.birthDate,
      },
    };
  }
}

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  isNewUser: boolean;
  user: {
    id: string;
    nickname: string;
    avatarUrl: string | null;
    birthDate: string;
  };
}
