import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { ProfileEntity } from '../profile/profile.entity.js';

@Injectable()
export class UsersService {

  constructor (
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(ProfileEntity)
    private profileRepository:Repository<ProfileEntity>
  ){}

  getAllUsers (){
    return this.userRepository.find({
      relations: {
        profile: true
      }
    });
  }

  async createUser (user: CreateUserDto){
    // validate duplicated email
    const dupEmail = await this.userRepository.findOne({
      where: {email: user.email}
    })

    if (dupEmail) {
      return 'the user with the given email already exist!'
    }

    // create profile
    const profile = this.profileRepository.create()
    await this.profileRepository.save(profile)

    // create the user
    const newUser = this.userRepository.create(user);

    // insert profile_id into user and save it
    newUser.profile = profile;
    await this.userRepository.save(newUser);

    return 'user has been created'
  }

  async getUserById (userId: number){
    let user = await this.userRepository.findOneBy({id: userId})

    if (!user){
      return 'user not found'
    }

    return user
  }

  updateUser (userId: number):string {
    return 'user has been updated'
  }

  async deleteUser(userId: number){
    // find the user with given Id
    const user = await this.userRepository.findOneBy({id: userId})
    if (!user){
      return 'user not found'
    }

    // delete user
    await this.userRepository.delete(user.id)

    return 'User was deleted successfully.'
  }
  
}
