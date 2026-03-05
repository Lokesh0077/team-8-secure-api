import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtGuard } from './auth/jwt/jwt.guard';

@Controller()
export class AppController {

  @UseGuards(JwtGuard)
  @Get('profile')
  getProfile() {
    return {
      message: 'This is protected data and Verified by JWT Guard'
    };
  }

}