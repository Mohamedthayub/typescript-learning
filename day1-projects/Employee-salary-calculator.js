"use strict";
function salary_calculator(salary, HRA, DA, deductions) {
    let total_salary = salary + HRA + DA;
    let afterDetection = total_salary - deductions;
    let finalSalary = afterDetection;
    return finalSalary;
}
console.log(salary_calculator(10000, 1000, 2000, 0));
