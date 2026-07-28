
const addbtn = document.getElementById("add");
const subbtn = document.getElementById("subtract");
const multbtn = document.getElementById("multiply");
const divbtn = document.getElementById("divide");

const nb1 = document.getElementById("nb1");
const nb2 = document.getElementById("nb2");

const result = document.getElementById("result");

function calculate(operation) {
    const number1 = parseFloat(nb1.value);
    const number2 = parseFloat(nb2.value);
   

    if (nb1.value === "" || nb2.value === "") {
        result.textContent = "Please enter numbers.";
        return;
    }

    else if (isNaN(number1) || isNaN(number2)) {
        result.textContent = "Please enter only valid numbers.";
        return;
    }

    else {
         let calculationResult;
        switch (operation) {
            case "add":
                calculationResult = number1 + number2;
                break;
            case "subtract":
                calculationResult = number1 - number2;
                break;
            case "multiply":
                calculationResult = number1 * number2;
                break;
            case "divide":
                if (number2 === 0) {
                    result.textContent = "Error: Division by zero is not allowed.";
                    return;
                }
                calculationResult = number1 / number2;
                break;
        }
        result.textContent = "Result = " + calculationResult;
        clearInputs();
    }
}

function clearInputs() {
    nb1.value = "";
    nb2.value = "";
}

addbtn.addEventListener("click", () => {
    calculate("add");
});

subbtn.addEventListener("click", () => {
    calculate("subtract");
});

multbtn.addEventListener("click", () => {
    calculate("multiply");
});     

divbtn.addEventListener("click", () => {
    calculate("divide");
}); 
