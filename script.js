let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");
let clearBtn = document.getElementById("clear");
let equalBtn = document.getElementById("equal");

let expression = "";

/* Loop through buttons */
buttons.forEach(button => {
    button.addEventListener("click", function () {

        let value = this.innerText;

        if (value !== "=" && value !== "C") {
            expression += value;
            display.value = expression;
        }
    });
});

/* Clear display */
clearBtn.addEventListener("click", function () {
    expression = "";
    display.value = "";
});

/* Calculate result */
equalBtn.addEventListener("click", function () {
    try {
        expression = eval(expression);
        display.value = expression;
    } catch (error) {
        display.value = "Error";
        expression = "";
    }
});
