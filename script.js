// elements section:
const display = document.querySelector("#display");

const numbersBtn = document.querySelectorAll(".number");

const operatorsBtn = document.querySelectorAll(".operator");

const equalBtn = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");

let firstNumber = "";
let secondNumber = "";
let operator = "";

// function section:
const add = function (num1, num2) {
    return Number(num1) + Number(num2);
};

const subtract = function (num1, num2) {
    return Number(num1) - Number(num2);
};

const multiply = function (num1, num2) {
    return Number(num1) * Number(num2);
};

const divide = function (num1, num2) {
    return Number(num1) / Number(num2);
};

numbersBtn.forEach(numberBtn => {
    
    numberBtn.addEventListener("click", () => {
    
        display.textContent += numberBtn.textContent;

    });
});

operatorsBtn.forEach(operatorBtn => {

    operatorBtn.addEventListener("click", () => {

        if (operator && display) {

            secondNumber = display.textContent;
            if (operator === "+") {
                display.textContent = add(firstNumber, secondNumber);
                operator = "";
                
            } else if (operator === "-") {
                display.textContent = subtract(firstNumber, secondNumber);
                operator = "";
                
            } else if (operator === "x") {
                display.textContent = multiply(firstNumber, secondNumber);
                operator = "";
                
            } else if (operator === "/") {
                display.textContent = divide(firstNumber, secondNumber);
                operator = "";
                
            }
        }

        operator = operatorBtn.textContent;

        firstNumber = display.textContent;
    
        display.textContent = "";

    });
});

equalBtn.addEventListener("click", () => {

    secondNumber = display.textContent;

    if (operator === "+") {
        display.textContent = add(firstNumber, secondNumber);
    } else if (operator === "-") {
        display.textContent = subtract(firstNumber, secondNumber);
    } else if (operator === "x") {
        display.textContent = multiply(firstNumber, secondNumber);
    } else if (operator === "/") {
        display.textContent = divide(firstNumber, secondNumber);
    }

});

clearBtn.addEventListener("click", () => {

    display.textContent = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";

});