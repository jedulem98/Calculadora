let firstNumber="";
let secondNumber="";
let operator="";
let firstOperationDone=false;
let maxDecimals=2; 

function numberAssign(digit) {
  if (firstOperationDone === true) {
    firstNumber = "";
    firstOperationDone = false;
  }
  
  let firstArr = [...firstNumber];
  let secArr = [...secondNumber];

  if (operator === "") {
    if (firstArr.some(hasDecimal) && digit === ".") {
      return;
    }
    firstNumber = firstNumber + digit;
  } else {
    if (secArr.some(hasDecimal) && digit === ".") {
      return;
    }
    secondNumber = secondNumber + digit;
  }
}

function operatorHandler(nextOperator){
    if (secondNumber!==""){
        firstNumber = operate(operator,firstNumber,secondNumber).toString();
        secondNumber="";
    }
        operator=nextOperator;
        firstOperationDone = false
}

function clearAll(){
 firstNumber="";
 secondNumber="";
 operator="";
 firstOperationDone = false
}


function handleEquals(){
    if (secondNumber!==""){
        firstNumber = operate(operator,firstNumber,secondNumber).toString();
        secondNumber="";
        operator="";
        firstOperationDone=true;
    }
 
}



const hasDecimal= (char)=> char===".";



// ================= OPERACIONES ============
const add = function(a,b) {
	return (a+b).toFixed(maxDecimals);
};

const subtract = function(a,b) {
		return (a-b).toFixed(maxDecimals);
};

const multiply = function(a,b) {
		return (a*b).toFixed(maxDecimals);
};

const divide = function(a,b) {
    if (b===0){
        return "ERROR 404";
    }
		else return (a/b).toFixed(maxDecimals);
};

// === HANDLER DE SIMBOLO ========
 function operate (operator, a, b){
     a = Number(a);
     b = Number(b);
switch (operator){
    case "+":
        return add(a,b);
    case "-":
         return subtract(a,b);
    case "*":
         return multiply(a,b);
    case "/":
        return divide(a,b);
}
}

function displayUpdate(){
  const display = document.querySelector('.display');
  const text= firstNumber+operator+secondNumber;

  if (text===""){
    display.textContent="0";
  } else {
    display.textContent=text;
  }
}


// ====== DYNAMIC USER INPUTS

const buttons= document.querySelectorAll('button');

for (const button of buttons){
  button.addEventListener('click',(e)=> {
  
  if (button.classList.contains('digit')){
    numberAssign(button.textContent);
  }
  else if (button.classList.contains('operator')){
    operatorHandler(button.textContent);
  }
  else if (button.classList.contains('equalBtn')){
  handleEquals(button.textContent);
  }
  else if (button.classList.contains('clearBtn')){
  clearAll(button.textContent);
  }
displayUpdate();
});

}
