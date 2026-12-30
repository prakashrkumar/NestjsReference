import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './user.schema.js';

@Module({
  imports:[
    // sechema ka registration
    MongooseModule.forFeature([{
      name:User.name,
      schema:UserSchema
    }])
  ],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
