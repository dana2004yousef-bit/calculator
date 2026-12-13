/**
 * ============================================
 *  آلة حاسبة تفاعلية - أساسيات JavaScript
 *  الأسبوع 08 - المهمة 01
 * ============================================
 */

// TODO 1: الحصول على عناصر DOM
const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const equalsBtn = document.getElementById("equalsBtn");

// TODO 2: متغيرات حالة الآلة الحاسبة
let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetDisplay = false;

// TODO 3: أزرار الأرقام
function appendNumber(number) {
    if (shouldResetDisplay) {
        currentValue = "";
        shouldResetDisplay = false;
    }
    if (number === "." && currentValue.includes(".")) return;
    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else {
        currentValue += number;
    }
    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// TODO 4: أزرار العمليات
function chooseOperator(op) {
    if (operator !== null && previousValue !== "" && !shouldResetDisplay) {
        calculate();
    }
    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;

    previousDisplay.textContent = `${previousValue} ${operator}`;

    operatorButtons.forEach(btn => btn.classList.remove("active"));
    // نحدد الزر النشط من الـ event لو موجود
    const activeBtn = document.querySelector(`[data-operator="${op}"]`);
    if (activeBtn) activeBtn.classList.add("active");
}

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// TODO 5: دالة الحساب
function calculate() {
    if (operator === null || previousValue === "") return;

    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = prev + curr;
            break;
        case "-":
            result = prev - curr;
            break;
        case "*":
            result = prev * curr;
            break;
        case "/":
            if (curr === 0) {
                currentValue = "خطأ";
                previousValue = "";
                operator = null;
                previousDisplay.textContent = "";
                updateDisplay();
                shouldResetDisplay = true;
                return;
            }
            result = prev / curr;
            break;
        case "%":
            result = prev % curr;
            break;
        default:
            return;
    }

    // TODO 6: تقليل المنازل العشرية
    result = parseFloat(result.toFixed(10));

    currentValue = result.toString();
    previousValue = "";
    operator = null;
    previousDisplay.textContent = "";
    shouldResetDisplay = true;

    operatorButtons.forEach(btn => btn.classList.remove("active"));
    updateDisplay();
}

equalsBtn.addEventListener("click", calculate);

// TODO 6: المسح والحذف
function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetDisplay = false;
    previousDisplay.textContent = "";
    operatorButtons.forEach(btn => btn.classList.remove("active"));
    updateDisplay();
}

function backspace() {
    if (shouldResetDisplay) return;
    currentValue = currentValue.slice(0, -1);
    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }
    updateDisplay();
}

clearBtn.addEventListener("click", clearCalculator);
backspaceBtn.addEventListener("click", backspace);

// TODO 7: دعم لوحة المفاتيح
document.addEventListener("keydown", function(event) {
    if (/^[0-9.]$/.test(event.key)) {
        appendNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        event.preventDefault();
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Escape") {
        clearCalculator();
    } else if (event.key === "Backspace") {
        backspace();
    }
});

// دالة تحديث الشاشة
function updateDisplay() {
    let displayValue = currentValue;

    if (displayValue.length > 12 && displayValue !== "خطأ") {
        displayValue = parseFloat(displayValue).toExponential(6);
    }

    currentDisplay.textContent = displayValue;
}

updateDisplay();