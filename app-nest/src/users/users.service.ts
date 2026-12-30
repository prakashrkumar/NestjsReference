import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
    

  

    createUser(createUserDto:CreateUserDto){
       return {
        success:true,
        message:"User created Successfully",
        data:createUserDto
       }
    }



}
