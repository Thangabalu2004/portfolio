const display = document.querySelector('.output');
const historyContent = document.querySelector('.history-content');
let firstOperand = null;
let operator = null;
let currentOperand = '0';
let shouldResetScreen = false;
let history = [];

function updateDisplay() {
    display.textContent = currentOperand;
}

function inputDigit(digit) {
    if (shouldResetScreen) {
        currentOperand = digit;
        shouldResetScreen = false;
    } else {
        currentOperand = currentOperand === '0' ? digit : currentOperand + digit;
    }
}

function inputDecimal() {
    if (shouldResetScreen) {
        currentOperand = '0.';
        shouldResetScreen = false;
        return;
    }
    if (!currentOperand.includes('.')) {
        currentOperand += '.';
    }
}

function clear() {
    currentOperand = '0';
    firstOperand = null;
    operator = null;
    shouldResetScreen = false;
}

function addToHistory(calculation, result) {
    history.push(`${calculation} = ${result}`);
    if (history.length > 10) {
        history.shift(); // Keep only last 10 calculations
    }
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    historyContent.innerHTML = history.map(item => 
        `<div class="history-item">${item}</div>`
    ).join('');
    historyContent.scrollTop = historyContent.scrollHeight;
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentOperand);

    if (operator && shouldResetScreen) {
        operator = nextOperator;
        return;
    }

    if (firstOperand === null && !isNaN(inputValue)) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        const calculation = `${firstOperand} ${operator} ${inputValue}`;
        currentOperand = `${parseFloat(result.toFixed(7))}`;
        addToHistory(calculation, currentOperand);
        firstOperand = result;
    }

    shouldResetScreen = true;
    operator = nextOperator;
}

function calculate(first, second, op) {
    switch (op) {
        case '+':
            return first + second;
        case '-':
            return first - second;
        case '×':
            return first * second;
        case '÷':
            return first / second;
        default:
            return second;
    }
}

document.querySelector('.buttons').addEventListener('click', (event) => {
    if (!event.target.matches('button')) return;

    const button = event.target;
    const value = button.dataset.value;

    if (button.classList.contains('number')) {
        if (value === '.') {
            inputDecimal();
        } else {
            inputDigit(value);
        }
        updateDisplay();
    } else if (button.classList.contains('operator')) {
        switch (value) {
            case 'AC':
                clear();
                updateDisplay();
                break;
            case '±':
                currentOperand = (parseFloat(currentOperand) * -1).toString();
                updateDisplay();
                break;
            case '%':
                currentOperand = (parseFloat(currentOperand) / 100).toString();
                updateDisplay();
                break;
            case '=':
                if (operator && firstOperand !== null) {
                    handleOperator(null);
                    updateDisplay();
                }
                break;
            default:
                handleOperator(value);
                break;
        }
    }
});