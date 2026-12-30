import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module.js';






export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // mongodb connection
    MongooseModule.forRoot(
     'mongodb://localhost:27017/myApp' // local ke liye
     //'mongodb+srv://prakashru217032000_db_user:SI12yraRyxHa6bwF@myapp.syjs1xb.mongodb.net/myApp'
    ),
    UsersModule
 
 ],
  controllers: [AppController],
  providers: [AppService],
  exports:[]
})
export class AppModule {}
 


  

