function validateNumber(num1: number, num2:number){
    if(num1 < 0  || num2 < 0){
        return "Invalid number";
    }
}
function add(num1: number, num2:number){
    if(num1 == 0 || num2 == 0){
        throw new Error("Zero divition Error")
    }
    return num1 + num2;
}
function sub(num1: number, num2:number){
    return num1 - num2
}
function multiplication(num1: number, num2:number){
    return num1 * num2
}
function divition (num1: number, num2: number){
    return num1 / num2;
}

try{
    const result  =  add(10,20);
    console.log(result);
}
catch(error : unknown){
    if(error instanceof Error){
        console.error("Math Error :",error.message)
    }
}

