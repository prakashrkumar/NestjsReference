import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import {JwtModule} from "@nestjs/jwt"
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/jwt-auth/role.guard.js';
@Module({
    imports:[
        TypeOrmModule.forFeature([
            User
        ]),
        // for jwt config
        JwtModule.registerAsync({
            inject:[ConfigService],
            useFactory:(configService:ConfigService)=>{
                const secret=configService.get<string>("JWT_SECRET")
                if(!secret){
                    throw new Error("JWT secret is not configure")

                }
                return {
                    secret,
                    signOptions:{
                        expiresIn:'15m'
                    }
                }
            }
        })
    
    ],
    controllers: [UsersController],
    providers: [
        UsersService,
        JwtAuthGuard,
        RolesGuard
    ],
})
export class UsersModule {}
