const display = document.getElementById('display');
const buttons = Array.from(document.querySelectorAll('.btn'));
let currentExpression = '';

const buttonMap = {};
buttons.forEach(btn => {
    buttonMap[btn.innerText.trim()] = btn;
});

function updateDisplay() {
    if (currentExpression === '') {
        display.innerText = '0';
    } else {
        display.innerText = currentExpression;
    }
}

function highlightButton(buttonText) {
    const button = buttonMap[buttonText];
    if (button) {
        button.style.backgroundImage = 'linear-gradient(red, #ff0000)';
        button.style.boxShadow = '0 0 12px 2px red';
        button.style.transform = 'scale(0.95)';

        setTimeout(() => {
            button.style.backgroundImage = '';
            button.style.boxShadow = '';
            button.style.transform = '';
        }, 100);
    }
}

function pressed(value) {
    if (currentExpression === 'Error') {
        currentExpression = '';
    }
    currentExpression += value;
    updateDisplay();
    highlightButton(value);
}

function clearAll() {
    currentExpression = '';
    updateDisplay();
    highlightButton('C');
}

function backspace() {
    if (currentExpression === 'Error') {
        clearAll();
    } else {
        currentExpression = currentExpression.slice(0, -1);
        updateDisplay();
    }
    highlightButton('<');
}

function calculate() {
    try {
        let result = eval(currentExpression);

        if (!isFinite(result)) {
            currentExpression = 'Error';
        } else {
            currentExpression = String(result);
        }
    } catch (error) {
        currentExpression = 'Error';
    }
    updateDisplay();
    highlightButton('=');
}

updateDisplay();

document.addEventListener('keydown', (event) => {
    const key = event.key;
    event.preventDefault();

    if ('0123456789./*+-'.includes(key)) {
        pressed(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearAll();
    } else if (key === ',') {
        pressed('.');
    }
});