"use strict";
class User {
    name = "Prakash";
    age = 26;
    solve(a, b) {
        return a + b;
    }
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const user = new User("prakash", 26);
console.log(user);
console.log(user.solve(2, 3));
