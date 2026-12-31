import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()  
export class AppService {
  constructor(private readonly configService:ConfigService){}
  getHello(): string {
    return 'Hello World kay chal rahha rupam!';
  }

 getAppConfig() {
  const port=this.configService.get<string>('PORT','development')
  const enviroment=this.configService.get<string>('NODE_ENV')
  console.log(enviroment)
  console.log("PORT:",port)
  return {
    port,
    enviroment
  }
 }
}
