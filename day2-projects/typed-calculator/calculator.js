"use strict";
function validateNumber(num1, num2) {
    if (num1 < 0 || num2 < 0) {
        return "Invalid number";
    }
}
function add(num1, num2) {
    if (num1 == 0 || num2 == 0) {
        throw new Error("Zero divition Error");
    }
    return num1 + num2;
}
function sub(num1, num2) {
    return num1 - num2;
}
function multiplication(num1, num2) {
    return num1 * num2;
}
function divition(num1, num2) {
    return num1 / num2;
}
try {
    const result = add(10, 20);
    console.log(result);
}
catch (error) {
    if (error instanceof Error) {
        console.error("Math Error :", error.message);
    }
}
