function calculate(operator) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let result = 0;


    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("result").innerText = "Please enter both numbers";
        return;
    }


    else if (operator === '+') {
        result = n1 + n2;
    }
    else if (operator === '-') {
        result = n1 - n2;
    }
    else if (operator === '*') {
        result = n1 * n2;
    }
    else if (operator === '/') {
        result = n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
    }

    document.getElementById("result").innerText = result;

}