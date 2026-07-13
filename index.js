const display = document.getElementById("display")
let isResult = false
const operators = [ "+", "-", "*", "/"]
function appendToDisplay(input) {
    
    // if the display contain an Error, we clear the display
    if(display.value.includes('Error')) {
        display.value = ""
    }
        //if the calculation get a infinity result, we clear the display

      if(display.value.includes('Infinity')) {
        display.value = ""
    }
    // After we clicked on calculate, 
    //if input is a operator, we change the result state to a calculate state
    if(operators.includes(input)) {
        isResult = false
    }
    // else we clear the display to start a new calculation 
    if (isResult === true) {
        display.value = ""
        isResult = false
    }
    // we can't start a calculation without a number
    // so the display is empty, we can't add a operator or a dot
    if ( display.value === "" && (operators.includes(input) || input === "." )){
        display.value = ""
    } else {
        display.value += input;
    }
    
}

function clearDisplay() {
    display.value = ""
}

function calculate() {
    // we can't calculate a empty string
    if(display.value === "") return true

    // we can't calculate an error
    if(display.value.includes('Error')) {
        display.value += "Error"
    } 

    //if the calculation get a infinity result, we clear the display
    if(display.value.includes('Infinity')) {
        display.value = ""
        return true
    }

    try{
        display.value = eval(display.value)
        isResult = true;
    } catch(error) {
        display.value = "Error"
    }
}