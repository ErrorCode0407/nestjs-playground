import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TweetService } from './tweet.service.js';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';
import { UpdateTweetDto } from './dtos/update-tweet.dto.js';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) { }

  @Get(':userId')
  getTweets(@Param('userId', ParseIntPipe) userId: number){
    return this.tweetService.getUserTweets(userId)
  }

  @Post(':userId')
  createTweet(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() tweet: CreateTweetDto
  ) {
    // find the user
    return this.tweetService.createTweet(userId , tweet)
  }

  @Patch(':tweetId')
  updateTweet(
    @Param('tweetId', ParseIntPipe) tweetId: number,
    @Body() newTweet: UpdateTweetDto
  ){
    return this.tweetService.updateTweet(tweetId , newTweet);
  }


  @Delete(':tweetId')
  deleteTweet(@Param('tweetId' , ParseIntPipe) tweetId: number){
    return this.tweetService.deleteTweet(tweetId);
  }
}
