const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentInput = "0";
let previousInput = "";
let selectedOperator = null;
let shouldResetScreen = false;

// Update calculator display
function updateDisplay() {
    currentOperand.textContent = currentInput;

    if (selectedOperator !== null && previousInput !== "") {
        previousOperand.textContent =
            `${previousInput} ${selectedOperator}`;
    } else {
        previousOperand.textContent = "";
    }
}

// Enter numbers
function appendNumber(number) {

    if (shouldResetScreen) {
        currentInput = "0";
        shouldResetScreen = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (number === "." && currentInput === "0") {
        currentInput = "0.";
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Choose an operation
function chooseOperator(operator) {

    if (currentInput === "Error") return;

    if (selectedOperator !== null && !shouldResetScreen) {
        calculate();
    }

    previousInput = currentInput;
    selectedOperator = operator;
    shouldResetScreen = true;

    updateDisplay();
}

// Perform calculations
function calculate() {

    if (selectedOperator === null || previousInput === "") {
        return;
    }

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);

    let result;

    if (selectedOperator === "+") {
        result = firstNumber + secondNumber;

    } else if (selectedOperator === "-") {
        result = firstNumber - secondNumber;

    } else if (selectedOperator === "×") {
        result = firstNumber * secondNumber;

    } else if (selectedOperator === "÷") {

        if (secondNumber === 0) {
            currentInput = "Error";
            previousInput = "";
            selectedOperator = null;
            shouldResetScreen = true;
            updateDisplay();
            return;
        }

        result = firstNumber / secondNumber;
    }

    if (!Number.isFinite(result)) {
        currentInput = "Error";
    } else {
        currentInput = String(
            Number(result.toPrecision(10))
        );
    }

    previousInput = "";
    selectedOperator = null;
    shouldResetScreen = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    selectedOperator = null;
    shouldResetScreen = false;

    updateDisplay();
}

// Delete the last digit
function deleteNumber() {

    if (shouldResetScreen || currentInput === "Error") {
        currentInput = "0";
        shouldResetScreen = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Calculate percentage
function calculatePercentage() {

    if (currentInput === "Error") return;

    currentInput = String(
        parseFloat(currentInput) / 100
    );

    updateDisplay();
}

// Add event listeners to number buttons
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// Add event listeners to operator buttons
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// Add event listeners to action buttons
actionButtons.forEach(button => {
    button.addEventListener("click", () => {

        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();

        } else if (action === "delete") {
            deleteNumber();

        } else if (action === "percent") {
            calculatePercentage();

        } else if (action === "equals") {
            calculate();
        }

    });
});

// Keyboard support
document.addEventListener("keydown", event => {

    if (/^[0-9.]$/.test(event.key)) {
        appendNumber(event.key);

    } else if (event.key === "+") {
        chooseOperator("+");

    } else if (event.key === "-") {
        chooseOperator("-");

    } else if (event.key === "*") {
        chooseOperator("×");

    } else if (event.key === "/") {
        event.preventDefault();
        chooseOperator("÷");

    } else if (event.key === "Enter" || event.key === "=") {
        calculate();

    } else if (event.key === "Backspace") {
        deleteNumber();

    } else if (event.key === "Escape") {
        clearCalculator();

    } else if (event.key === "%") {
        calculatePercentage();
    }
});

// Initial display
updateDisplay();