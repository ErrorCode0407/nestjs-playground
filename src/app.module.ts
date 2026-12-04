import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { TweetModule } from './tweet/tweet.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [UsersModule, TweetModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
