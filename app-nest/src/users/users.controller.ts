import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './create-user.dto.js';
import { UpdateUserDto } from './update-user.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userService:UsersService) {} 
  @Post()
  create(@Body()createUserDto:CreateUserDto){
    return this.userService.createUser(createUserDto);
  }
  @Get()
  getAllUser(
    @Query('page') page:string="1",
    @Query('limit') limit:string="10"
  ){
 
    return this.userService.getAllUsers(
      Number(page),
    Number(limit)
    );
     
  }

  @Get('search')
  findByEmail(@Query('email') email:string){
    return this.userService.findByEmail(email);

  }

  @Get(':id')
  getUserFindById(@Param('id')id:string){
    const user=this.userService.userFindById(id)
  if(!user){
    throw new NotFoundException("user not found")
  }
  return user;
  }

  @Patch(':id')
  upadteUserByPatch(
    @Param('id')id:string,
    @Body()updateUserDto:UpdateUserDto
  ){
return this.userService.update(id,updateUserDto)
  }
@Delete(':id')
remove(@Param('id')id:string){
    return this.userService.remove(id);
}



}
