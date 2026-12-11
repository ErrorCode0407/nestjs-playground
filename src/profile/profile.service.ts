import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfileEntity } from './profile.entity.js';

@Injectable()
export class ProfileService {

  constructor (
    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>
  ){}

  getAllProfiles(){
    return this.profileRepository.find({
      relations: {
        user: true
      }
    });
  }
}
