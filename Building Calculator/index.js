  let num1 = Number(prompt("enter first number"));
        let num2 = Number(prompt("enter second number"));
        let operator = prompt("enter operator (+, -, *, /,): ");

        let result;

        if(operator === "+"){
            result = num1 + num2;
        } else if (operator === "-" ){
            result = num1 - num2;
        } else if (operator === "*"){
            result = num1 * num2;
        } else if (operator === "/"){
            result === num1 / num2;
        } else {
            result = "invalid operator!";
        }

        alert("result : " + result);


         function sayHello() {
    alert("Hello! You clicked the button.");
  }