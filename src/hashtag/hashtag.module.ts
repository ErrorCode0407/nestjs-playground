import { Module } from '@nestjs/common';
import { HashtagController } from './hashtag.controller.js';
import { HashtagService } from './hashtag.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HashtagEntity } from './hashtag.entity.js';

@Module({
  controllers: [HashtagController],
  providers: [HashtagService],
  imports: [TypeOrmModule.forFeature([HashtagEntity])],
  exports: [HashtagService]
})
export class HashtagModule {}
