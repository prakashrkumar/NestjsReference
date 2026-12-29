import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService:UsersService){}
    @Get()
    getUser(@Query('page') page:string){
return page;
    }

@Post()
createUser(@Body() body:any){
    return {
        name:body.name
    };
//     @Post()
// createUser(@Body('name') name:string){
//     return {
//         name:name
//     };
}
    }
       
    



