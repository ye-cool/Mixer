import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Follow, Comment, Challenge, ChallengeEntry } from './social.entity';
import { SocialController } from './social.controller';
import { SocialService } from './social.service';

@Module({
  imports: [TypeOrmModule.forFeature([Follow, Comment, Challenge, ChallengeEntry])],
  controllers: [SocialController],
  providers: [SocialService],
})
export class SocialModule {}
