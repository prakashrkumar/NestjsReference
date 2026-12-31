import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('posts')
export class Post{
    @PrimaryGeneratedColumn()
    id!:number;

    @Column()
    title!:string

    @Column()
    content!:string

   @CreateDateColumn()
   createAt!:Date;

   @UpdateDateColumn()
   updatedAt!:Date;

   @ManyToOne('User','posts')
   @JoinColumn({name:"userId"})
   user!:any;
} 
