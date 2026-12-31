import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { Repository } from 'typeorm';
import { RegisterDto } from './dto/register.dto.js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository:Repository<User>,
        private readonly jwtService:JwtService
    ){}
    async register(
    registerDto:RegisterDto 
    ){
const existingUser=await this.userRepository.findOne({
    where:{
        email:registerDto.email
    }
})
if(existingUser){
    throw new ConflictException("Email already registerd")
}
// password hash karna hai
const hashedPassword=await bcrypt.hash(registerDto.password,10);

const user=this.userRepository.create({
    name:registerDto.name,
    email:registerDto.email,
    password:hashedPassword
})
  const savedUser=await this.userRepository.save(user);
  const {password,...result}=savedUser; // aise karne se passsword nahi aayaega
  return {
    message:"user created successfully",
    user:result
  }
    }


    async Login(loginDto:LoginDto){
        const user=await this.userRepository.createQueryBuilder('user')
                    .addSelect('user.password')
                    .where('user.email=:email',{
                        email:loginDto.email
                    }).getOne()
                    if(!user){
                        throw new UnauthorizedException("Invalid Email or password");
                    }
             const isPasswordValid=await bcrypt.compare(
                loginDto.password,
                user.password
             )  
             if(!isPasswordValid) {
                throw new UnauthorizedException("Invalid email or password")
             } 
             // Jwt token generation
             const payload={
                sub:user.id,
                email:user.email,
                role:user.role // for role base authentation
             }
             const accessToken=await this.jwtService.signAsync(payload)
             return {
                access_token:accessToken,
                message:'Login successfully',
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    role:user.role
                }
             }   
    }      
   
}


