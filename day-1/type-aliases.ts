// import { isRouteErrorResponse } from "react-router";

const user:{
    name:string,
    age:number,
    email:string
} = {
    name:"Mohamed",
    age:21,
    email:"Mohamed@gmail.com"
}
console.log(user);

/* 
type aliases is  we can reuse the  object when
we create  new object thats what type aliases 
*/
type User = {
    name:string,
    age:number,
    email:string   
}
const user1:User = {
    name :"Thayub",
    age:20,
    email:"Thayub@gmail.com"
}
console.log(user1);
const user2:User = {
    name:"buyath",
    age:22,
    email:"buyath@gmail.com"
}
console.log(user2);

//  type aliases with union type 
type Status = "pending" | "approved" | "rejected";

let orderStatus: Status = "pending";
// isRouteErrorRespo
console.log(orderStatus);