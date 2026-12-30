import { Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UppercasePipe } from '../uppercase/uppercase.pipe.js';
import { AgePipe } from '../age/age.pipe.js';
import { TrimPipe } from '../trim/trim.pipe.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

   @Get(":name")
   getUser(
    @Param('name',UppercasePipe) name:string
   ){
    return {
        name
    }
   }

   @Get("age/:age")
   getAge(
    @Param('age',AgePipe) age:number
   ){
    return {
        age
    }
   }




   @Get()
   getUserTrim(
    @Query('search',TrimPipe) search:string
   ){
   return{
    search
   }
   }

    

  
}
