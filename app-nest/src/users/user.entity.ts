import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Post } from "../posts/post.entity.js";

@Entity('users')
export class User{
    @PrimaryGeneratedColumn()
    id!:number;

    @Column()
    name!:string;

   @Column({unique:true})
   email!:string;

   @Column({select:false,nullable:true})
   password!:string;


   @Column({type:'varchar',default:'user'})
   role!:string

 

  
} 
