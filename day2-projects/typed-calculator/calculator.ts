
function validateNumber(num1: number, num2: number): boolean {
    return num1 >= 0 && num2 >= 0;
}

function add(num1: number, num2: number): number {
    return num1 + num2;
}

function sub(num1: number, num2: number): number {
    return num1 - num2;
}

function multiplication(num1: number, num2: number): number {
    return num1 * num2;
}

function division(num1: number, num2: number): number {
    if (num2 === 0) {
        throw new Error("Cannot divide by zero");
    }

    return num1 / num2;
}

try {
    const num1 = 10;
    const num2 = 20;

    if (!validateNumber(num1, num2)) {
        throw new Error("Numbers must be non-negative");
    }

    console.log("Addition:", add(num1, num2));
    console.log("Subtraction:", sub(num1, num2));
    console.log("Multiplication:", multiplication(num1, num2));
    console.log("Division:", division(num1, num2));

} catch (error: unknown) {
    if (error instanceof Error) {
        console.error("Math Error:", error.message);
    } else {
        console.error("Unexpected error");
    }
}
