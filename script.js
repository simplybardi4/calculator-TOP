// elements section:
const display = document.querySelector("#display");

const numbersBtn = document.querySelectorAll(".number");

const operatorsBtn = document.querySelectorAll(".operator");

const equalBtn = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");

let currentInput
let firstnumber
let operator

// function section:
const add = function (num1, num2) {
    return num1 + num2;
};

const subtract = function (num1, num2) {
    return num1 - num2;
};

const multiply = function (num1, num2) {
    return num1 * num2;
};

const divide = function (num1, num2) {
    return num1 / num2;
};

numbersBtn.forEach(numberBtn => {
    
    numberBtn.addEventListener("click", () => {
    
        display.textContent += numberBtn.textContent;

    });
});

operatorsBtn.forEach(operatorBtn => {

    operatorBtn.addEventListener("click", () => {

    operator = operatorBtn.textContent;
    
    

    });
});