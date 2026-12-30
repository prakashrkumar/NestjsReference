import { BadRequestException, Body, ConflictException, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, HttpCode, HttpException, InternalServerErrorException, NotFoundException, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res, UnauthorizedException, UseFilters } from '@nestjs/common';

import { UsersService } from './users.service.js';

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
