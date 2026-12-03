import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { TweetService } from './tweet.service.js';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService){}

  @Get(':userId')
  getTweets(@Param('userId', ParseIntPipe) userId: number):object {
    return this.tweetService.getUserTweets(userId)
  }
}
