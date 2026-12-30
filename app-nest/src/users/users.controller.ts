import { BadRequestException, Body, ConflictException, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, HttpCode, HttpException, InternalServerErrorException, NotFoundException, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res, UnauthorizedException, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';

import { UsersService } from './users.service.js';

import { HttpExceptionFilter } from '../common/filter/http-exception/http-exception.filter.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { LoggingInterceptor } from '../logging/logging.interceptor.js';

@Controller('users')
@UseFilters(HttpExceptionFilter)
//@UseGuards(AuthGuard) // controller level per means es controller me all route per ->ya likhne per apply ho jayae ga
//@UseInterceptors(LoggingInterceptor)// controller level per means es controller me all route per ->ya likhne per apply ho jayae ga
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Get('profile')
    @UseGuards(AuthGuard) // particular routes per
   // @UseInterceptors(LoggingInterceptor)// particular routes per
    getProfile(){
      return [
          {id:1,name:"prakash kumar"},
       {id:2,name:"Ramesh kumar"},
       {id:3,name:"Pooja Bhushan"}
      
      ]

   }
 





   

    

  
}
