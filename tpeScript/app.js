"use strict";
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
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "ADMIN";
    UserRole["USER"] = "USER";
    UserRole["MANAGER"] = "MANAGER";
})(UserRole || (UserRole = {}));
console.log(UserRole.ADMIN);
