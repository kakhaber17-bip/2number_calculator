function calculate() {

  let num1 = Number(prompt("Enter first number"));

  while (isNaN(num1)) {
    alert("Please enter a valid number!");
    num1 = Number(prompt("Enter first number"));
  }

  let operator = prompt("Enter operator (+, -, *, /)");

  let num2 = Number(prompt("Enter second number"));

  while (isNaN(num2)) {
    alert("Please enter a valid number!");
    num2 = Number(prompt("Enter second number"));
  }

  if (operator == "+") {
    alert(num1 + num2);
  } 
  else if (operator == "-") {
    alert(num1 - num2);
  } 
  else if (operator == "*") {
    alert(num1 * num2);
  } 
  else if (operator == "/") {
    alert(num1 / num2);
  } 
  else {
    alert("Invalid operator!");
  }

}

calculate();