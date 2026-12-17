import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { TweetService } from './tweet.service.js';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';
import { UpdateTweetDto } from './dtos/update-tweet.dto.js';
import { PaginationQueryDto } from '../common/pagination/dtos/pagination-query.dto.js';

// http://localhost:3000/tweet
@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) { }

  // get: http://localhost:3000/tweet?page=1&limit=10
  @Get()
  getAllTweets(@Query() paginationQueryDto: PaginationQueryDto) {
    return this.tweetService.getAllTweets(paginationQueryDto)
  }

  // get: http://localhost:3000/tweet/userId?page=1&limit=10
  @Get(':userId')
  getUserTweets(
    @Param('userId', ParseIntPipe) userId: number,
    @Query() paginationQueryDto: PaginationQueryDto
  ) {
    return this.tweetService.getUserTweets(userId, paginationQueryDto)
  }

  // post: http://localhost:3000/tweet/userId
  @Post(':userId')
  createTweet(@Param('userId', ParseIntPipe) userId: number, @Body() tweetDto: CreateTweetDto) {
    return this.tweetService.createTweet(userId, tweetDto)
  }

  // patch: http://localhost:3000/tweet/tweetId
  @Patch(':tweetId')
  updateTweet(@Param('tweetId', ParseIntPipe) tweetId: number, @Body() newTweet: UpdateTweetDto) {
    return this.tweetService.updateTweet(tweetId, newTweet);
  }

  // delete: http://localhost:3000/tweet/tweetId
  @Delete(':tweetId')
  deleteTweet(@Param('tweetId', ParseIntPipe) tweetId: number) {
    return this.tweetService.deleteTweet(tweetId);
  }
}
