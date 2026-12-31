import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {TypeOrmModule} from "@nestjs/typeorm"
import { UsersModule } from './users/users.module.js';
import { PostsModule } from './posts/posts.module.js';
import {ConfigModule, ConfigService} from "@nestjs/config"
import { UploadsModule } from './uploads/uploads.module.js';


const  enviroment=process.env.NODE_ENV || "development"


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
   ConfigModule.forRoot({
    isGlobal:true,
   envFilePath:[
    `.env.${enviroment}`,
    ".env"
   ]
   }),
   TypeOrmModule.forRootAsync({
    imports:[ConfigModule],
    inject:[ConfigService],
    useFactory:(config:ConfigService)=>({
      type:"postgres",
      host:config.get<string>('DB_HOST'),
      port:config.get<number>('DB_PORT'),
      username:config.get<string>('DB_USERNAME'),
      password:config.get<string>('DB_PASSWORD'),
      database:config.get<string>('DB_DATABASE'),
      autoLoadEntities:true,
      synchronize:true
    })
   }),
   UsersModule,
   PostsModule,
   UploadsModule 
 ],
  controllers: [AppController],
  providers: [AppService],
  exports:[]
})
export class AppModule {}
 


  

