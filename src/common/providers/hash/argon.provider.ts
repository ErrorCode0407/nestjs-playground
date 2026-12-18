import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2'
import { HashingProvider } from './hashing.provider.js';

@Injectable()
export class ArgonProvider implements HashingProvider {
  async hashPassword(rawPassword: string): Promise<string> {
    return await argon2.hash(rawPassword)
  }

  async comparePassword(rawPassword: string, hashedPassword: string): Promise<boolean> {
    return await argon2.verify(hashedPassword , rawPassword)
  }
}