import { Module } from '@nestjs/common';
import { TweetController } from './tweet.controller.js';
import { TweetService } from './tweet.service.js';
import { UsersModule } from '../users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TweetEntity } from './tweet.entity.js';

@Module({
  controllers: [TweetController],
  providers: [TweetService],
  imports: [TypeOrmModule.forFeature([TweetEntity]),UsersModule]
})

export class TweetModule {}
