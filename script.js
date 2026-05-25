var inputResult = document.getElementById("inputResult");
var number = (num) => {
    var lastValue = inputResult.value.toString().slice(inputResult.value.length - 1);
    console.log(lastValue);
    if (lastValue === "+" || lastValue === "-" || lastValue === "*" || lastValue === "/") {
        if (num === "+" || num === "-" || num === "*" || num === "/") {
            Toastify({
                text: "You can't enter two operators together",
                className: "info",
                style: {
                    background: "linear-gradient(to right, #ff6a00, #ee0979)"
                }
            }).showToast();
        }
        else {
            inputResult.value += num;
        }
    }
    else {
        inputResult.value += num;
    }
}
const equal = () => {
    inputResult.value = eval(inputResult.value);
}
const clearAll = () => {
    inputResult.value = "";
}
const del = () => {
    inputResult.value = inputResult.value.toString().slice(0, inputResult.value.length - 1)
}
const newSet = () => {
    inputResult.value = `(${inputResult.value})`;
}

const square = () => {
    inputResult.value = inputResult.value * inputResult.value;
    // inputResult.value =Math.pow(inputResult.value, 2);
}
const cube = () => {
    inputResult.value = inputResult.value * inputResult.value * inputResult.value;
}
const cubeRoot = () => {
    inputResult.value = Math.cbrt(inputResult.value);
}
const squareRoot = () => {
    inputResult.value = Math.sqrt(inputResult.value);
}

const percentage = () => {
    var Value = inputResult.value + "%";

    if (Value.toString().includes("%")) {
        var numb = parseFloat(Value);
        result = numb / 100;  // 2+50% => 2+50 , 50% =>50/100 => 0.5
        inputResult.value = result;
    }
    if (Value.toString().includes("%") && Value.toString().includes("+")) {
        var numb = Value.toString().split("+");

        var num1 = Number(numb[0]);  // 2
        var num2 = numb[1];   // 50%
        var num3 = parseFloat(num2) / 100;  // 50% => 50/100 => 0.5
        var num4 = parseFloat(num3) * Number(num1)  // 0.5*2 => 1

        var result = num4 + num1; // 1+2=>3
        inputResult.value = result

    }
}

// FOr supporting The keyboard input
document.addEventListener("keydown", (event) => {
    if (
        !isNaN(event.key) ||
        event.key === "+" ||
        event.key === "-" ||
        event.key === "*" ||
        event.key === "/" ||
        event.key === "%" ||
        event.key === "."
    ) {
        number(event.key)
    }
    else if (event.key === "Enter") {
        equal();
    } else if (event.key === "Backspace"){
        del()
    }
    else if (event.key === "Escape"){
        clearAll()
    }
})