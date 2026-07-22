// elements section:
const display = document.querySelector("#display");

const numbersBtn = document.querySelectorAll(".number");

const operatorsBtn = document.querySelectorAll(".operator");

const equalBtn = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");

// Variables:
let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldClearDisplsy = false;

// function section:
function calculation(num1, op, num2) {
    if (op === "+") {
        return add(num1, num2);
    } else if (op === "-") {
        return subtract(num1, num2);
    } else if (op === "x") {
        return multiply(num1, num2);
    } else if (op === "/") {
        return divide(num1, num2);
    }
};

function clearAll() {
    display.textContent = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    shouldClearDisplsy = false;
};

const add = (num1, num2) => Number(num1) + Number(num2);
const subtract = (num1, num2) => Number(num1) - Number(num2);
const multiply = (num1, num2) => Number(num1) * Number(num2);
const divide = (num1, num2) => Math.round((Number(num1) / Number(num2)) * 100) / 100;

// eventListeners:
numbersBtn.forEach(numberBtn => {
    
    numberBtn.addEventListener("click", () => {

        if (shouldClearDisplsy) {

            display.textContent = "";

            shouldClearDisplsy = false;
        }

        if (firstNumber && secondNumber && operator) {
            clearAll();
        }
    
        display.textContent += numberBtn.textContent;

    });
});

operatorsBtn.forEach(operatorBtn => {

    operatorBtn.addEventListener("click", () => {

        if (operator) {
            if (shouldClearDisplsy == true) {

                operator = operatorBtn.textContent;

            } else {

                secondNumber = display.textContent;

                if (operator == "/" && secondNumber == "0") {

                    alert("You can't divide any number to zero!");
                    clearAll();
                    return;

                } else {
                    display.textContent = calculation(firstNumber, operator, secondNumber);

                    shouldClearDisplsy = true;
                }
            }
        }

        operator = operatorBtn.textContent;

        firstNumber = display.textContent;
    
        shouldClearDisplsy = true;

    });
});

equalBtn.addEventListener("click", () => {

    if (shouldClearDisplsy == false) {

        secondNumber = display.textContent;

        if (operator == "/" && secondNumber == "0") {

            alert("You can't divide any number to zero!");

            clearAll();

            return;

        }

        display.textContent = calculation(firstNumber, operator, secondNumber);
    }
});


clearBtn.addEventListener("click", () => {
    clearAll();
});
