import { BadRequestException, Injectable, NotFoundException, RequestTimeoutException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { ProfileEntity } from '../profile/profile.entity.js';
import { PaginationProvider } from '../common/pagination/pagination.provider.js';
import type { CreateUserDto } from './dtos/create-user.dto.js';
import type { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../common/pagination/dtos/pagination-query.dto.js';
import type { PaginationInterface } from '../common/pagination/pagination.interface.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    @InjectRepository(ProfileEntity)
    private profileRepository: Repository<ProfileEntity>,

    private readonly paginationProvider: PaginationProvider
  ) { }

  async getAllUsers(paginationQueryDto: PaginationQueryDto): Promise<PaginationInterface<UserEntity>> {
    try {
      return await this.paginationProvider.paginationQuery(
        paginationQueryDto,
        this.userRepository,
        undefined,
        { profile: true }
      )
    } catch (error) {
      console.log(error);
      throw new RequestTimeoutException('An error has occurred. please try again later');
    }
  }

  async createUser(userDto: CreateUserDto) {
    // validate duplicated email and username
    const [dupUsername, dupEmail] = await Promise.all([
      this.userRepository.findOneBy({ user_name: userDto.user_name }),
      this.userRepository.findOneBy({ email: userDto.email })
    ])

    if (dupUsername) throw new BadRequestException("This username already exists on this site.");
    if (dupEmail) throw new BadRequestException("This email already exists on this site.");

    // create profile
    const profile = this.profileRepository.create()
    await this.profileRepository.save(profile)

    // create the user
    const newUser = this.userRepository.create(userDto);

    // insert profile_id into user and save it
    newUser.profile = profile;
    await this.userRepository.save(newUser);

    return 'user has been created'
  }

  async getUserById(userId: number) {
    let user = await this.userRepository.findOneBy({ id: userId })

    if (!user) throw new NotFoundException("user by given id was not found");

    return user
  }

  async deleteUser(userId: number) {
    // find the user with given Id
    const user = await this.getUserById(userId)

    // delete user and
    const result = await this.userRepository.delete(user.id)

    if (!result.affected) throw new NotFoundException('user by given id was not found');

    return 'User was deleted successfully.'
  }

}
