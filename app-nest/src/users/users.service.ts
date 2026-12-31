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
        page:number,
        limit:number
    ){
        const skip=(page-1)*limit;
        const[users,total]=await Promise.all([
            this.userModel.find().skip(skip).limit(limit),
            this.userModel.countDocuments()
        ])
        const totalPages=Math.ceil(total/limit)
       return {
        data:users,
        pagination:{
            total,
            page,
            limit,
            totalPages

        }
       }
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
