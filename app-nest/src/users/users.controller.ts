import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('users')
export class UsersController {
constructor(
    private readonly userService:UsersService
){}

@Post()
create(@Body() createUserDto:CreateUserDto){
    return this.userService.create(
      createUserDto
    )
}
@Get()
findAll(){
    return this.userService.findAll()
}
@Get(':id')
findOne(@Param('id')id:string){
    return this.userService.findOne(Number(id))
}

@Patch(':id')
upadteByPatch(
    @Param('id') id:string,
    @Body() updateUserDto:UpdateUserDto
){
 return this.userService.upadteBypatch(
    Number(id),
    updateUserDto
 )  
}

@Delete(':id')
remove(
    @Param('id')id:string
){
    return this.userService.remove(Number(id))
}

}
