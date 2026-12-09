let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');

// Screen update karne ke liye
function updateDisplay() {
    currentDisplay.innerText = currentInput; // curr display ma 0 likha huna chaiy
    if (operator != null) {
        const displayOp = operator === '*' ? '×' : operator === '/' ? '÷' : operator;
        previousDisplay.innerText = `${previousInput} ${displayOp}`;// koi -,+,/ kry gu uper uper show hu gi value calculater 
    } else {
        previousDisplay.innerText ='';
    }
}

// Numbers aur dot (.) add karne ke liye
function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '' && number === '.') currentInput = '0';
    
    currentInput += number;
    updateDisplay();
}

// Operators (+, -, *, /, %) select karne ke liye
function appendOperator(op) {
    if (operator !== null && !shouldResetScreen) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
    updateDisplay();
}

// Hisab (Calculation) karne ke liye
function calculate() {
    if (operator === null || shouldResetScreen) return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero!");
                clearAll();
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    // Decimal numbers ko clean rakhne ke liye
    currentInput = Math.round(result * 100000000) / 100000000 + '';
    operator = null;
    previousInput = '';
    shouldResetScreen = true;
    updateDisplay();
}

// Poora screen clear (AC) karne ke liye
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

// Ek digit peeche (DEL) karne ke liye
function deleteLast() {
    if (shouldResetScreen) return;
    currentInput = currentInput.toString().slice(0, -1);
    if (currentInput === '' || currentInput === '-') {
        currentInput = '0';
    }
    updateDisplay();
}

// Keyboard se type karne ke liye support
document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') appendNumber(e.key);
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '%') appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearAll();
});                       