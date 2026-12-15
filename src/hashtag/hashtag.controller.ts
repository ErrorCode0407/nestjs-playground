import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { HashtagService } from './hashtag.service.js';
import { CreateHashtagDto } from './dtos/create-hashtag.dto.js';

// http://localhost:3000/hashtag
@Controller('hashtag')
export class HashtagController {
  constructor (
    private readonly hashtagService: HashtagService
  ){}
  
  // get: http://localhost:3000/hashtag
  @Get()
  getAllHashtags(){
    return this.hashtagService.getAllHashtags()
  }

  // get: http://localhost:3000/hashtag/tagId
  @Get(':tagId')
  getHashtagById(@Param('tagId' , ParseIntPipe) tagId: number){
    return this.hashtagService.getHashtagById(tagId)
  }

  // post: http://localhost:3000/hashtag
  @Post()
  createHashtag(@Body() hashtagDto: CreateHashtagDto){
    return this.hashtagService.createHashtag(hashtagDto)
  }

  // delete: http://localhost:3000/hashtag/tagId
  @Delete(':tagId')
  deleteHashtag(@Param('tagId' , ParseIntPipe) tagId: number){
    return this.hashtagService.deleteHashtag(tagId)
  }

  // delete: http://localhost:3000/hashtag/soft-delete/tagId
  @Delete('soft-delete/:tagId')
  softDeleteHashtag(@Param('tagId' , ParseIntPipe) tagId: number){
    return this.hashtagService.softDeleteHashtag(tagId)
  }
}
