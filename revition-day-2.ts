// function sayHello(name:string){
//     console.log(`Hello ${name}`)
// }

// sayHello("Thayub")

function hey(name = "thayub"){ // this is default  parameter value
    return name
}
console.log(hey());


// interface  Employee { 
//     id:number,
//     name:string,
//     email:string,
//     salary:number,
//     department:string
// }

// const employee1:Employee = {
//     id:1,
//     name:"Mohd Thayub",
//     email:"mohdthayub@gmail.com",
//     salary:10000,
//     department:"Engineering"
// }

// const employee2: Employee = {
//     id:2,
//     name:"Basha",
//     email:"basha@gmail.com",
//     salary:20000,
//     department:'Teacher'
// }
/*
When to use: Interfaces are particularly useful for defining API request objects, database entity structures, React props and service contracts.
*/

// interface Person {
//     readonly name:string,
//     age:number
// }

// interface Emp extends Person {
//     salary:number,
//     department:string,
//     phone?:number
// }
// we use extend keyword  to get the Peron nama && age
// const emp1:Emp = {
//     name:"Thayub",
//     age:20,
//     salary:2000,
//     department:"Engineering", 
//     phone:8220726040
// }
// const emp2:Emp =  {
//     name:"Mohamed",
//     age:21,
//     salary:10000,
//     department:"Accounts"
// }
// console.log(emp1);
// console.log(emp2);
// console.log(emp1.name)
// emp1.name = "Mohd" we can only read the property can't update it 


/*
9. Intersection Types
Intersection types combine multiple types into one.

We use the & operator.
*/

type Employee = {
    name:string;
    age:number;
}
type department = {
    role:string;
    salary:number;
}
type FullEmployee = Employee & department;

const emp1:FullEmployee = {
    name:"Thayub",
    age:20,
    role:"SDE",
    salary:1000
}
console.log(emp1);