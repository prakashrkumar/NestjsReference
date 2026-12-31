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
       name?:string,
       email?:string,
       minAge?:number,
       maxAge?:number,
       page:number=1,
       limit:number=5
    ){
       // const filter=name ? {name}:{};
        // if multiple filter then

        const filter:any={};
        if(name){
            filter.name=name;
        }
        if(email){
            filter.email=email;
        }
         if(email){
            filter.email=email;
        }
        if(minAge || maxAge){
            if(minAge){
                filter.age.$gte=minAge
            }
            if(maxAge){
                filter.age.$lte=maxAge;
            }
        }

   const skip= (page-1)*limit;
       return this.userModel.find(filter).skip(skip).limit(limit);
       
     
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
