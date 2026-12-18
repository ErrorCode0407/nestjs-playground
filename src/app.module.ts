import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { TweetModule } from './tweet/tweet.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileModule } from './profile/profile.module.js';
import { HashtagModule } from './hashtag/hashtag.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaginationModule } from './common/pagination/pagination.module.js';
import { HashModule } from './common/providers/hash/hash.module.js';
import appConfig from './config/app.config.js';
import databaseConfig from './config/database.config.js';
import envValidation from './config/env.validation.js';

const NODE_ENV = process.env.NODE_ENV;

@Module({
  imports: [UsersModule,
    TweetModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !NODE_ENV ? '.env' : `.env.${NODE_ENV}`,
      load: [appConfig, databaseConfig],
      validationSchema: envValidation
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => (
        console.log(configService.get<boolean>('appConfig.environment')), {
          type: 'postgres',
          autoLoadEntities: configService.get<boolean>('database.autoLoadEntities'),
          synchronize: configService.get<boolean>('database.synchronize'),
          host: configService.get<string>('database.host'),
          port: configService.get<number>('database.port'),
          username: configService.get<string>('database.username'),
          password: configService.get<string>('database.password'),
          database: configService.get<string>('database.database')
        })
    }), ProfileModule, HashtagModule, PaginationModule, HashModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
