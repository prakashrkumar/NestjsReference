import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {TypeOrmModule} from "@nestjs/typeorm"
import { UsersModule } from './users/users.module.js';
import { PostsModule } from './posts/posts.module.js';






export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
   TypeOrmModule.forRoot({
    type:"postgres",
    host:"localhost",
    port:5432,
    username:"postgres",
    password:"Prakashr@0234",
    database:"nestjs_course",
     autoLoadEntities:true,
     synchronize:true

   }),
   UsersModule,
   PostsModule 
 
 ],
  controllers: [AppController],
  providers: [AppService],
  exports:[]
})
export class AppModule {}
 


  

