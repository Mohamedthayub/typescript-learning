interface Employee{
    id:number,
    name:string,
    salary:number,
    department:string,
    email:string,
    phone:number,
    readonly employee_id:number      
}


const Employee1 :Employee  = {
    id:1,
    name:"Mohideen Thayub",
    salary :10000,
    department:"Engineering",
    email:"mohideen.thayub@gmail.com",
    phone:8220726040,
    employee_id:121
}
const Employee2 :Employee = {
    id: 1,
    name:"Mohamed",
    salary:20000,
    department:'Marketing',
    email:"mohamed@gmail.com",
    phone:8015908743,
    employee_id:434
}
console.log(Employee1);
console.log(Employee2);

// Employee1.employee_id =  4343 
// if we try to access the read only property i will get the error because we can only read it not access and modify it

function showEmployeeDetails(employee: Employee): void {
    console.log("Employee Name :",employee.name);
    console.log("Employee Salary :",employee.salary);
    console.log("Employee Department :",employee.department);
    console.log("Employee Phone :",employee.phone);
    console.log("Employee Email :",employee.email);
}

function showEmployeeAnnualSalary(salary: number){
    console.log("Employee Annual Salary :",salary * 12);
}
showEmployeeDetails(Employee1);

showEmployeeAnnualSalary(Employee2.salary);
