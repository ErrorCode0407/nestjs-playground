import { Module } from '@nestjs/common';
import { HashingProvider } from './hashing.provider.js';
import { ArgonProvider } from './argon.provider.js';

@Module({
  providers: [{
    provide: HashingProvider,
    useClass: ArgonProvider
  }],
  exports: [HashingProvider]
})
export class HashModule {}
