import { Controller, Get } from '@nestjs/common';
import { ProfileService } from './profile.service.js';

@Controller('profile')
export class ProfileController {
  constructor (private readonly profileService: ProfileService){}

  @Get()
  getAllProfiles(){
    return this.profileService.getAllProfiles()
  }

}
