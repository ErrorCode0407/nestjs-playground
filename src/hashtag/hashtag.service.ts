import { BadRequestException, Injectable, NotFoundException, RequestTimeoutException } from '@nestjs/common';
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
    try {
      return await this.hashtagRepository.find({
        relations: {
          tweets: true
        }
      })
    } catch (error) {
      console.log(error);
      throw new RequestTimeoutException('An error has occurred. please try again later');
    }
  }

  async getHashtagById(hashtagId: number){
    const hashtag = await this.hashtagRepository.findOne({
      where: {
        id: hashtagId
      },
      relations: {
        tweets: true
      }
    });

    if (!hashtag) throw new NotFoundException("hashtag by given id was not found");

    return hashtag;
  }


  async createHashtag(hashtagDto: CreateHashtagDto){
    // validate dup tag
    const dupTag = await this.hashtagRepository.findOneBy({name: hashtagDto.name})
    if (dupTag) throw new BadRequestException("This hashtag already exists.")

    // create a new hashtag and save it
    const newTag = this.hashtagRepository.create(hashtagDto)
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

  async deleteHashtag(tagId: number){
    const tag = await this.getHashtagById(tagId)

    const result = await this.hashtagRepository.delete({id: tag.id})

    if (!result.affected) throw new NotFoundException('hashtag by given id was not found');

    return 'hashtag was deleted successfully'
  }

  async softDeleteHashtag(tagId: number){
    const tag = await this.getHashtagById(tagId)

    const result = await this.hashtagRepository.softDelete({id: tag.id})

    if (!result.affected) throw new NotFoundException('hashtag by given id was not found');
    
    return 'hashtag was deleted successfully'
  }
}
