import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { TweetModule } from './tweet/tweet.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './users/users.entity.js';
/* .env */
import dotenv from 'dotenv';
dotenv.config();

@Module({
  imports: [UsersModule, TweetModule, AuthModule , TypeOrmModule.forRootAsync({
   useFactory: () => ({
     type: 'postgres',
      entities: [Users],
      synchronize: true, // this is just for development environment and we will remove this for production environment
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USERNAME,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DBNAME
   })
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
