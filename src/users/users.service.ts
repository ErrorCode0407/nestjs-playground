import { BadRequestException, Injectable, NotFoundException, RequestTimeoutException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { PaginationProvider } from '../common/pagination/pagination.provider.js';
import { HashingProvider } from '../common/providers/hash/hashing.provider.js';
import { ProfileService } from '../profile/profile.service.js';
import type { CreateUserDto } from './dtos/create-user.dto.js';
import type { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../common/pagination/dtos/pagination-query.dto.js';
import type { PaginationInterface } from '../common/pagination/pagination.interface.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,

    private readonly profileService: ProfileService,
    private readonly paginationProvider: PaginationProvider,
    private readonly hashingProvider: HashingProvider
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

    // get user entered data from userDto
    const { user_name , email , password: rawPassword } = userDto
    // hash password
    const password = await this.hashingProvider.hashPassword(rawPassword)

    // create profile
    const profile = await this.profileService.createProfile()

    // create user
    const newUser = this.userRepository.create({
      user_name,
      email,
      password,
      profile: profile
    });

    // save user
    await this.userRepository.save(newUser);

    return 'Your account has been successfully created.'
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

  async getUserByUsername (user_name: string){
    const user = await this.userRepository.findOneBy({user_name})
    if (!user) throw new UnauthorizedException('user not found');
    return user;
  }

}
