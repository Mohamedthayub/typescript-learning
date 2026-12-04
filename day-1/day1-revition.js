"use strict";
// function add(a:number, b:number){
//     return  a + b;
// }
// console.log(add(10,20));
// let age: number = 20;
// console.log( age);
// function greet(name: string){
//     return ` Hello My name is ${name}`;
// }
// console.log(greet("Thayub"));
// console.log(greet(29));
// let nameS: string = "Thayub";
// let age: number = 22;
// let address: string = "42 a/5  South Thaikka Street";
// let isStudent:boolean = true;
// console.log(nameS,age,address);
// console.log(isStudent);
//  array of names
let student_name = ["mohamed", "mohideen", "thayub"];
console.log(student_name);
// tuples of value 
let user = [
    1, "Mohamed", true
];
console.log(user);
// first value  should be number,second is string and third is boolean
// object types 
const User = {
    name: "Mohamed",
    age: 20,
    // email:"mohamed@gmail.com"
};
console.log(User);
// type interface 
// let number = 20;
// let username = "Thayub";
// number = "Thayub";
// username = 20;
// console.log(number);
// console.log(username)
// it will throw error because of type interface 
// Union Types 
let userId;
userId = 20;
userId = "UserId";
console.log(userId);
const user1 = {
    name: "Mohamed",
    age: 20,
    email: 1123
};
console.log(user1);
