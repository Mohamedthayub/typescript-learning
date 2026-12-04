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
let student_name: string[] = ["mohamed","mohideen","thayub"];
console.log(student_name);


// tuples of value 

let user: [number,string,boolean] = [
    1,"Mohamed",true
];
console.log(user);

// first value  should be number,second is string and third is boolean



// object types 

const  User: {
    name : string,
    age:number,
    email?:string
} = {
    name:"Mohamed",
    age:20,
    // email:"mohamed@gmail.com"
}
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


let userId:number | string;
userId = 20;
userId = "UserId"
console.log(userId);


// type aliases 

type User = {
    name : string,
    age : number,
    email:string
}

const user1 : User = {
    name: "Mohamed",
    age:20,
    email:"mohamed@gmail.com"
}
console.log(user1);
// we can re use the data when we type keyword