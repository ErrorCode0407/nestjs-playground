import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class TweetService {
  constructor (private readonly userService: UsersService){}

  tweets: {userId: number, content: string, date: Date} [] = [
    {userId: 1, content: "i guess im afraid" , date: new Date("2018-01-01")},
    {userId: 2, content: "we need money or we are dead" , date: new Date("2018-02-02")},
    {userId: 4, content: "i miss mr pearson" , date: new Date("2018-04-04")}
  ]

  getUserTweets(userId: number):object {
    const getUser = this.userService.getUserById(userId)
    if (getUser.success === false){
      return {
        success: getUser.success,
        data: getUser.data
      }
    }
    const getTweet = this.tweets.filter(t => t.userId === userId)

    if (getTweet.length === 0){
      return {
        success: true,
        data: []
      }
    }
    
    const response = getTweet.map((t => {
      return {
        author: getUser.user?.name,
        content: t.content,
        date: t.date
      }
    }))
    return response
  }


}
