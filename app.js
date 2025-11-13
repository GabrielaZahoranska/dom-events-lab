/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentInput = ''; // stores the entered number
let previousInput = ''; // stores the previous number 
let operator = null; // stores the operator

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', (event) => {
  // make sure the clicked element is one of the calculator buttons
  if (!event.target.classList.contains('button')) return;

  const value = event.target.innerText; // get the text inside the clicked button

  console.log(value); 

  // Clear functionality
  if (value === 'C') {
    currentInput = ''; // reset current input
    previousInput = ''; // reset previous input
    operator = null; // clear stored operator
    display.innerText = ''; // clear calculator display
    return;
  }

  // Handle number buttons
  if (event.target.classList.contains('number')) {
    currentInput += value; // add clicked number to current input
    display.innerText = currentInput; // show current number on display
    return;
  }

  // Handle operator buttons (+, -, *, /)
  if (event.target.classList.contains('operator')) {
    if (currentInput === '') return; // do nothing if user hasn’t entered a number yet
    operator = value; // store selected operator
    previousInput = currentInput; // move current number into previous slot
    currentInput = ''; // reset current input for next number
    return;
  }

  // Handle equals (=)
  if (event.target.classList.contains('equals')) {
    if (!operator || !previousInput || !currentInput) return; // ensure valid inputs exist

    const num1 = Number(previousInput); // convert previous input to number
    const num2 = Number(currentInput); // convert current input to number

    // Operations
    const operations = {
      '+': (a, b) => a + b, 
      '-': (a, b) => a - b, 
      '*': (a, b) => a * b, 
      '/': (a, b) => (b !== 0 ? a / b : 'Error'), 
    };

    const result = operations[operator]?.(num1, num2); 

    display.innerText = result; // show result on calculator display

    // prepare for next operation
    currentInput = result.toString(); 
    previousInput = ''; 
    operator = null; 
  }
});
/*-------------------------------- Functions --------------------------------*/
