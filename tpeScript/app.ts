// // access modiffer

// class User {
//     public name:string="prakash";
//     private password:string="123";
//     printPasword():string{
//         return this.password;
//     };

//    protected role:string="Admin" ;
//    readonly id:number=12;
// }
// class Admin extends User{
//     getRole(){
//         return this.role
//     }
// }
// const user=new User();
// user.name="Rupam";
// //user.id=23;// cant chage readonly
// console.log(user.name)
// // console.log(user.password); can not access due to private
// console.log(user.printPasword())
// console.log(user.id)

// //console.log(user.role) // can to acces not duc to protcated

// const admin=new Admin();
// console.log(admin.getRole())




//constructo 

// class User{
//    constructor(
//     public name:string,
//     private password:string,
//     readonly id:number
//    ){}
// }

// const user=new User("prkash","123",1);

// console.log(user)





// Gernic

// function solve<T>(value:T):T{
//     return  value;

// }

// console.log(solve<number>(10));
// console.log(solve<string>("prakash"));
// console.log(solve<boolean>(true));


// class Box<T>{
//     value:T

//     constructor(value:T){
//         this.value=value;
//     }

// }

// const user1=new Box<number>(10);
// console.log(user1.value)

// const user2=new Box<string>("prakash");
// console.log(user2.value)





// // Genric interface

// interface ApiRes<T>{
//     success:boolean;
//     data:T
// }

// const res:ApiRes<string>={
//     success:true,
//     data:"user Createre"

// }

// console.log(res)




// // Genric constaint mean kuch specific type he supprot karga 
// function getLength<T extends {length:number}>(value:T){
//     return value.length;
// }
// console.log(getLength("prakash"))
// console.log(getLength([1,2,3]))
// // console.log(getLength(100))  ll beacuse length nahi hai





// Enum
// enum UserRole{
//     ADMIN="ADMIN",
//     USER="USER",
//     MANAGER="MANAGER"
// }

// console.log(UserRole.ADMIN)


// // type alaias


// type User={
//     name:string,
//     age:number
// }


// const user:User={
//     name:"prakash",
//     age:26
// }
// console.log(user.name)



// utility

// // a->partical
// interface User{
//     name:string;
//     email:string
// }
// type UpdatedUser=Partial<User>;
// const user:UpdatedUser={
//     name:"prakash"
// }
// console.log(user.name)


//b->pic
// interface User{
//     id:number,
//     name:string;
//     email:string
// }
// type UserInfo=Pick<User,"name" | "email">

// const user:UserInfo=
// {
// name:"prakash",

// email:"prakashr17032000@gmail.com"
// }

// c->Omit means kis ek proprtities ko skip kar skte
// interface User{
//     id:number,
//     name:string;
//     email:string
// }

// type userWithoutId=Omit<User,"id">

// const user:userWithoutId={
    
     
//     name:"prakash",
//     email:"prakashr17032000@gmail.com"
// }


// d->readonly

interface User{
    id:number,
    name:string;
    email:string
}
type ReadOnlyUser=Readonly<User>;

const  user:ReadOnlyUser={
    id:2,
    name:"prakash",
    email:"prakashr17032000@gmail.com"
}

//user.name:"pooja Bhusham"  // readonly ek bar sign ke bad change nahi kar skte





















