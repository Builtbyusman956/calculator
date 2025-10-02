
  const resultBox = document.querySelector(".resultBox p");
  let currentInput = "";
  let operator = "";
  let firstValue = "";
  function clearDisplay() {
    currentInput = "";
    operator = "";
    firstValue = "";
    resultBox.textContent = "0";
  }
  function press(value) {
    if (["+", "-", "*", "/","%"].includes(value)) {
      if (currentInput !== "") {
        firstValue = currentInput;
        operator = value;
        currentInput = "";
      }
    } else {
  
      currentInput += value;
      resultBox.textContent = currentInput;
    }
  }
  function calculate() {
    if (firstValue && operator && currentInput) {
      let expression = firstValue + operator + currentInput;
      let result = eval(expression); 
      resultBox.textContent = result;
      currentInput = result.toString();
      operator = "";
      firstValue = "";
    }
  }
  document.querySelectorAll(".btnss button").forEach(btn => {
    btn.addEventListener("click", () => {
      let val = btn.textContent;

      if (val === "AC") {
        clearDisplay();
      } else if (val === "=") {
        calculate();
      } else {
        press(val);
      }
    });
  });



