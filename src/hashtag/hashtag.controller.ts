import { Body, Controller, Get, Post } from '@nestjs/common';
import { HashtagService } from './hashtag.service.js';
import { CreateHashtagDto } from './dtos/create-hashtag.dto.js';

@Controller('hashtag')
export class HashtagController {
  constructor (
    private readonly hashtagService: HashtagService
  ){}
  
  @Get()
  getAllHashtags(){
    return this.hashtagService.getAllHashtags()
  }

  @Post()
  createHashtag(@Body() tag: CreateHashtagDto){
    return this.hashtagService.createHashtag(tag)
  }
}
