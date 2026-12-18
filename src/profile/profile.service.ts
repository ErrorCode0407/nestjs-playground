import { Injectable, RequestTimeoutException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProfileEntity } from './profile.entity.js';
import type { Repository } from 'typeorm';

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
  
  async createProfile():Promise<ProfileEntity>{
    try {
      const createProfile = this.profileRepository.create()
      const savedProfile = await this.profileRepository.save(createProfile)

      return savedProfile;
    } catch (error) {
      console.log(error);
      throw new RequestTimeoutException('An error has occurred. please try again later');
    }
  }
}
