function salary_calculator(salary:number, HRA:number,DA:number,deductions:number){

    let total_salary:number = salary + HRA  + DA;
    let afterDetection: number  = total_salary - deductions;
    let finalSalary:number  = afterDetection;
    return finalSalary;
}
console.log(salary_calculator(10000,1000,2000,0));