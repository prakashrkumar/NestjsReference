import { Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

   

    @Post()
    createUser(@Body() createUser:CreateUserDto){
       return this.userService.createUser(createUser) ;
    }

    @Get(":id")
    getUser(
        @Param('id',ParseIntPipe)id:number
    ){
return {
    id,
    type:typeof id
}
    }


        @Get("price/:price")
    getPrice(
        @Param('price',ParseFloatPipe)price:number
    ){
return {
    price,
    type:typeof price
}
    }

        @Get("active/:active")
    getActive(
        @Param('active',ParseBoolPipe)active:boolean
    ){
return {
    active,
    type:typeof active
}
    }


        @Get(":id")
    getUserUUID(
        @Param('id',ParseUUIDPipe)id:string
    ){
return {
    id,
    type:typeof id
}
    }


        @Get()
    getUserDefault(
        @Query("limi",new DefaultValuePipe(10),ParseIntPipe)limit:number
    ){
return {
    limit,
    type:typeof limit
}
    }

  
}
