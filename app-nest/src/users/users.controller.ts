import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Put, Res } from '@nestjs/common';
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

  
}
