import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema.js';
import { CreateUserDto } from './create-user.dto.js';
import { UpdateUserDto } from './update-user.dto.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private userModel:Model<User>
    ){}

    async createUser(createUserDto:CreateUserDto){
      return this.userModel.create(createUserDto);
    }
    async getAllUsers  (
       sortBy:string='createdAt',
       name:string='desc'
    ){
      const sortNmae=name==='asc'?1:-1
       return await this.userModel.find().sort({[sortNmae]:sortNmae});
       
     
       }
    

    async findByEmail(email:string){
        return await this.userModel.findOne({email})
    }
    async userFindById(id:string){
        return this.userModel.findById(id);
    }
    async update(
        id:string,
        updateUserDto:UpdateUserDto
    ){
   return this.userModel.findByIdAndUpdate(
    id,
    updateUserDto,
    {new:true}// update user return
   )
    }

    async remove(id:string){
        return this.userModel.findByIdAndDelete(id)
    }
}
