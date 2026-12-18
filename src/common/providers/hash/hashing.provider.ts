import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashingProvider {
  abstract hashPassword(rawPassword: string): Promise<string>;

  abstract comparePassword(rawPassword: string , hashedPassword: string): Promise<boolean>;
}