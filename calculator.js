// 1. Define basic operations
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? 'Error' : a / b; }

// 2. Store user inputs
let input = [];           // Stores numbers and operators as strings
let currentNumber = "";   // Builds the current number as user types

// 3. Populate the display
function updateDisplay(value) {
    const display = document.querySelector('#display');
    display.textContent = value;
}

// 4. Handle digit button clicks
function onDigitClick(digit) {
    // Prevent multiple decimals in one number
    if (digit === '.' && currentNumber.includes('.')) return;
    currentNumber += digit;
    updateDisplay(input.join(' ') + (currentNumber ? ' ' + currentNumber : ''));
}

// 5. Handle operator button clicks
function onOperatorClick(operator) {
    if (currentNumber === "" && input.length === 0 && operator !== "(") return; // Prevent starting with operator except '('
    if (currentNumber !== "") {
        input.push(currentNumber);
        currentNumber = "";
    }
    // Prevent two operators in a row (except for parentheses)
    if (isOperator(input[input.length - 1]) && operator !== "(" && operator !== ")") {
        input[input.length - 1] = operator;
    } else {
        input.push(operator);
    }
    updateDisplay(input.join(' '));
}

function isOperator(val) {
    return ['+', '-', '*', '/', '÷', '×'].includes(val);
}

// 6. Evaluate expression
function onEqualsClick() {
    if (currentNumber !== "") input.push(currentNumber);
    let expression = input.join(' ');
    // Replace display operators with JS operators
    expression = expression.replace(/÷/g, '/').replace(/×/g, '*');
    let result;
    try {
        // Evaluate safely
        result = Function('"use strict";return (' + expression + ')')();
        if (result === Infinity || result === -Infinity || isNaN(result)) result = 'Error';
    } catch {
        result = 'Error';
    }
    updateDisplay(result);
    input = [];
    currentNumber = "";
}

// 7. Clear functionality
function onClearClick() {
    input = [];
    currentNumber = "";
    updateDisplay('0');
}

// 8. Add event listeners to buttons
document.querySelectorAll('[data-digit]').forEach(btn =>
    btn.addEventListener('click', e => onDigitClick(e.target.dataset.digit))
);
document.querySelectorAll('[data-operator]').forEach(btn =>
    btn.addEventListener('click', e => onOperatorClick(e.target.dataset.operator))
);
document.querySelector('[data-equals]').addEventListener('click', onEqualsClick);
document.querySelector('[data-clear]').addEventListener('click', onClearClick);

// Initialize display
updateDisplay('0');