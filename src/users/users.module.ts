import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { ProfileEntity } from '../profile/profile.entity.js';
import { PaginationModule } from '../common/pagination/pagination.module.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
  imports: [TypeOrmModule.forFeature([UserEntity , ProfileEntity]),
    PaginationModule]
})
export class UsersModule {}
