import { Injectable } from '@nestjs/common';
import { HashtagEntity } from './hashtag.entity.js';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateHashtagDto } from './dtos/create-hashtag.dto.js';

@Injectable()
export class HashtagService {
  constructor (
    @InjectRepository(HashtagEntity)
    private hashtagRepository: Repository<HashtagEntity>
  ){}

  async getAllHashtags(){
    return await this.hashtagRepository.find()
  }


  async createHashtag(tag: CreateHashtagDto){
    // validate dup tag
    const dupTag = await this.hashtagRepository.findOne({
      where: {name: tag.name}
    })

    if (dupTag) {
      return 'this hashtag already exists.'
    }

    const newTag = this.hashtagRepository.create(tag)
    await this.hashtagRepository.save(newTag)
    return "hashtag created successfully"
  }

  async findHashtags(tagsId: number[]){
    return this.hashtagRepository.find({
      where:{
        id: In (tagsId)
      }
    })
  }
}
