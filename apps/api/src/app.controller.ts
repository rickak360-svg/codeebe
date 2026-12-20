import { Controller, Get, Header } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @SkipThrottle()
  @Header('Cache-Control', 'no-store')
  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }
}
