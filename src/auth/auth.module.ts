import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { ConfigModule } from '@nestjs/config';
import authConfig from './config/auth.config.js';
import { HashModule } from '../common/providers/hash/hash.module.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [UsersModule,
    ConfigModule.forFeature(authConfig),
    HashModule
  ],
})
export class AuthModule { }
