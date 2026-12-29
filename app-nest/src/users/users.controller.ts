import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
   constructor(private userService:UsersService){} ;
    @Get()
    getUsers(){
        return  this.userService.getusers();
    }
    @Get("count")
    getCount(){
        return {
            totalUser:this.userService.getTotalUser()
        }
    }
}
