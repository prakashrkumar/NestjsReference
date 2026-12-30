import { BadRequestException, Body, ConflictException, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, HttpCode, HttpException, InternalServerErrorException, NotFoundException, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res, UnauthorizedException, UseFilters } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UppercasePipe } from '../uppercase/uppercase.pipe.js';
import { AgePipe } from '../age/age.pipe.js';
import { TrimPipe } from '../trim/trim.pipe.js';
import { HttpExceptionFilter } from '../common/filter/http-exception/http-exception.filter.js';

@Controller('users')
@UseFilters(HttpExceptionFilter)
export class UsersController {
    constructor(private readonly userService: UsersService) {}
 @Get(':id')
 getUser(@Param('id') id:string){
    throw new NotFoundException("User not Foud")
 }
 





   

    

  
}
