import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('缺少认证令牌');
    }

    const token = authHeader.substring(7);
    const secret = this.configService.get<string>('JWT_SECRET', 'dev-secret');

    try {
      const payload = jwt.verify(token, secret) as { sub: string; type: string };
      if (payload.type !== 'access') {
        throw new UnauthorizedException('令牌类型错误');
      }
      request.user = { id: payload.sub };
      return true;
    } catch (err: any) {
      if (err instanceof UnauthorizedException) throw err;
      throw new UnauthorizedException('令牌无效或已过期');
    }
  }
}
