import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async findByPhone(phone: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { phone } });
  }

  async findByWechatUnionId(unionId: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { wechatUnionId: unionId } });
  }

  async findByAppleUserId(appleUserId: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { appleUserId } });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { id } });
  }

  async createUser(data: {
    phone?: string;
    wechatUnionId?: string;
    appleUserId?: string;
    nickname: string;
    avatarUrl?: string;
    birthDate: string;
  }): Promise<User> {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }

  async linkWechat(userId: string, wechatUnionId: string): Promise<void> {
    await this.userRepo.update(userId, { wechatUnionId });
  }

  async linkApple(userId: string, appleUserId: string): Promise<void> {
    await this.userRepo.update(userId, { appleUserId });
  }

  async updateProfile(
    userId: string,
    data: Partial<Pick<User, 'nickname' | 'avatarUrl' | 'allergens'>>,
  ): Promise<void> {
    await this.userRepo.update(userId, data);
  }

  async setAllergens(userId: string, allergens: string[]): Promise<void> {
    await this.userRepo.update(userId, { allergens });
  }
}
