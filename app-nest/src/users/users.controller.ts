import { Controller, Get, Param, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService:UsersService){}
    @Get()
    getUser(@Query('page') page:string){
return page;
    }
@Get('multiple')
    getUsers(
        @Query('page') page:string,
        @Query('limit') limit:string
    ){
        return {
            page:page,
            limit:limit
        }
    }

@Get('def')
    getSolve(
        @Query('page') page:string = "1",
        @Query('limit') limit:string
    ){
        return {
            page:page,
            limit:limit
        };
    }
       
    


}
