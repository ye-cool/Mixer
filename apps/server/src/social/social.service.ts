import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Follow, Comment, Challenge, ChallengeEntry } from './social.entity';

@Injectable()
export class SocialService {
  constructor(
    @InjectRepository(Follow) private followRepo: Repository<Follow>,
    @InjectRepository(Comment) private commentRepo: Repository<Comment>,
    @InjectRepository(Challenge) private challengeRepo: Repository<Challenge>,
    @InjectRepository(ChallengeEntry) private entryRepo: Repository<ChallengeEntry>,
  ) {}

  // === 关注 ===
  async follow(followerId: string, followingId: string) {
    if (followerId === followingId) throw new ForbiddenException('不能关注自己');
    const exists = await this.followRepo.findOne({ where: { followerId, followingId } });
    if (exists) return;
    await this.followRepo.save(this.followRepo.create({ followerId, followingId }));
  }

  async unfollow(followerId: string, followingId: string) {
    await this.followRepo.delete({ followerId, followingId });
  }

  // === 评论 ===
  async addComment(data: { recipeId: string; userId: string; content: string; imageUrl?: string; parentId?: string }) {
    return this.commentRepo.save(this.commentRepo.create(data));
  }

  async getComments(recipeId: string, page = 1, limit = 20) {
    const [items, total] = await this.commentRepo.findAndCount({
      where: { recipeId, isHidden: false, parentId: null as any },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit, take: limit,
    });
    return { items, total };
  }

  async reportComment(commentId: string) {
    const comment = await this.commentRepo.findOne({ where: { id: commentId } });
    if (!comment) return;
    comment.reportCount += 1;
    if (comment.reportCount >= 5) comment.isHidden = true;
    await this.commentRepo.save(comment);
  }

  // === 挑战 ===
  async getActiveChallenges() {
    return this.challengeRepo.find({ where: { status: 'active' }, order: { createdAt: 'DESC' } });
  }

  async getChallengeDetail(id: string) {
    const challenge = await this.challengeRepo.findOne({ where: { id } });
    const entries = await this.entryRepo.find({ where: { challengeId: id }, order: { createdAt: 'DESC' } });
    return { challenge, entries };
  }

  async joinChallenge(userId: string, challengeId: string, recordId: string) {
    const exists = await this.entryRepo.findOne({ where: { challengeId, userId, recordId } });
    if (exists) return;
    return this.entryRepo.save(this.entryRepo.create({ challengeId, userId, recordId }));
  }
}
