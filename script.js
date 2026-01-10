
const display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}
 

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Safely evaluate simple math expressions
    // Replace Unicode multiplication/division with JS operators
    const expression = display.value.replace(/×/g, '*').replace(/−/g, '-');
    // Prevent evaluation of dangerous characters
    if (/[^0-9.%+\-*/()\s]/.test(expression)) {
      display.value = 'Error';
      return;
    }
    // Handle percentage: convert 50% to (50/100)
    const prepared = expression.replace(/(\d+(?:\.\d+)?)%/g, '(($1)/100)');
    // eslint-disable-next-line no-eval
    const result = eval(prepared);
    display.value = result;
  } catch (e) {
    display.value = 'Error';
  }
}

function square() {
  const v = parseFloat(display.value);
  if (isNaN(v)) return;
  display.value = Math.pow(v, 2);
}

function toggleMode() {
  document.body.classList.toggle('light-mode');
}
