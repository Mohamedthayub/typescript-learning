interface Employee{
    id:number,
    name:string,
    role:string,
    isEmployee:boolean,
}
const employee1:Employee = {
    id:1,
    name:"Mohamed",
    role:"SDE",
    isEmployee:true
}

console.log(employee1)
// console.log(employee2)
const employee2: Employee = {
    id:2,
    name:"Aakib",
    role:"SRE",
    isEmployee:false
}

console.log(employee2)
// interface is like type we can use to define the structure of objects