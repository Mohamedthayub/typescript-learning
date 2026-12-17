// function add(a:number, b:number){
//     return  a + b
// }
// console.log(add(10,10));



// // let age: number = 21; 
// // console.log(age);


// let username: string = "Thayub";

// let age: number = 21;


// let isActive: boolean = true;

// console.log(username);
// console.log(age);
// console.log(isActive);

function sayName(name: string){
    return `Hello ${name}`
}
console.log(sayName("Thayub"))


function calculateTotalPrice(price:number,quantity:number){
    return price * quantity;
}
console.log(calculateTotalPrice(10,3));

// primitive data types

let Name: string = "Hello Thayub";

let age: number = 20;

let isLoggedIn: boolean = false;

console.log(Name);
console.log(age);

// Array and Tuples
let names: string[] = ["Mohamed","Mohideen","Thayub"];
names.push("Test");
console.log(typeof names);
console.log(names);

// set 

// Tuples
// A tuple is an array with a fixed structure and specific types at specific positions.
let user1:[number,string,boolean] =  [
    1,"Mohamed",true
];
console.log(user1);


// objects
const user: {
    name: string;
    age: number;
    email: string
    phone?:number
} = {

    name: "Mohamed",
    age: 21,
    email: "mohamed@gmail.com",
    // phone:8220726040
}
console.log(typeof user);
console.log(user);

function test(name:string){
    console.log(`Hello ${name}`);
}
test("Thayub");

// in function you cannot do type interface you should mention type of the parameter

let userage = 20;
// userage = "Thayub";  // this is type interface   the first intialization is number so you should only pass the integer
console.log(userage)


let userId : number | string;

userId = 101;
userId = "userId";
console.log(userId,userId);

// userId = true; // if you try to do this you will get the error



function getUser(id:number | string){
    return id
}
console.log(getUser(12));

// type alias to create blue of objects
type User = {
    name:string,
    age:number,
    email:string
}

const user2: User = {
    name:"Thayub",
    age:20,
    email:"Thayub@gmail.com"
}
console.log(user2);
const user3: User = {
    name:"Buyath",
    age:21,
    email:"Buyaht@gmail.com"

}
console.log(user3);