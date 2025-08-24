// Get the input element
const input = document.querySelector('.cal-input input');

// Store calculator state
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetInput = false;

// Update the display
function updateDisplay() {
    input.value = currentInput;
}

// Reset the calculator
function resetCalculator() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetInput = false;
    updateDisplay();
}

// Add a number to the display
function appendNumber(number) {
    // If current input is '0' or we need to reset, replace it
    if (currentInput === '0' || shouldResetInput) {
        currentInput = number;
        shouldResetInput = false;
    } else {
        // Otherwise, append the number
        currentInput += number;
    }
    updateDisplay();
}

// Add a decimal point
function appendDecimal() {
    if (shouldResetInput) {
        currentInput = '0.';
        shouldResetInput = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Handle operator buttons
function chooseOperation(op) {
    // If we already have an operation and numbers, calculate first
    if (operation !== null && !shouldResetInput) {
        compute();
    }
    
    previousInput = currentInput;
    operation = op;
    shouldResetInput = true;
}

// Perform calculation
function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case 'x':
            computation = prev * current;
            break;
        case '/':
            computation = prev / current;
            break;
        case '%':
            computation = prev % current;
            break;
        default:
            return;
    }
    
    currentInput = computation.toString();
    operation = null;
    shouldResetInput = true;
    updateDisplay();
}

// Handle special operations
function handleSpecialOperation(op) {
    const current = parseFloat(currentInput);
    
    switch (op) {
        case 'AC': // All Clear
            resetCalculator();
            break;
        case 'X': // Delete/Backspace
            if (currentInput.length === 1) {
                currentInput = '0';
            } else {
                currentInput = currentInput.slice(0, -1);
            }
            updateDisplay();
            break;
        case '+/-': // Toggle positive/negative
            currentInput = (-parseFloat(currentInput)).toString();
            updateDisplay();
            break;
        case '%': // Percentage
            currentInput = (parseFloat(currentInput) / 100).toString();
            updateDisplay();
            break;
        case '=': // Equals
            if (operation !== null) {
                compute();
            }
            break;
    }
}

// Add event listeners to all buttons
document.querySelectorAll('.cal-btn').forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;
        
        // Check what type of button was clicked
        if (!isNaN(buttonText) || buttonText === '.') {
            // It's a number or decimal point
            if (buttonText === '.') {
                appendDecimal();
            } else {
                appendNumber(buttonText);
            }
        } else if (['+', '-', 'x', '/'].includes(buttonText)) {
            // It's an operation
            chooseOperation(buttonText);
        } else {
            // It's a special operation (AC, X, +/-, %, =)
            handleSpecialOperation(buttonText);
        }
    });
});

// Initialize the calculator
resetCalculator();