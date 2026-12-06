type Student = {
    id:number,
    name:string,
    age:number,
    email:string,
    isEnrolled:boolean,
    phone?:number
}

const user1:Student  = {
    id:1,
    name:"Thayub",
    age: 20,
    email:"thayub@gmail.com",
    isEnrolled :true,
}
const user2:Student = {
    id:2,
    name:"Mohideen Thayub",
    age:20,
    email:"mohideen.thayub@gmail.com",
    isEnrolled:false,
    phone:8220726040
}
console.log(user1);
console.log(user2);
