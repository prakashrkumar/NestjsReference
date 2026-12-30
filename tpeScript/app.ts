class User{
    name:string="Prakash";
    age:number=26

    solve(a:number,b:number):number{
        return a+b;
    }

    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
}

const user1=new User("prakash",26);
const user2=new User("prakash kumar",21);
console.log(user1)
console.log(user1.solve(2,3));



// Access Modifier














