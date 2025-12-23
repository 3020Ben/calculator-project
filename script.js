// CALCULATOR PROGRAM

const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
    adjustFontSize();
}

function backspace(){
    display.value = display.value.slice(0, -1);
    adjustFontSize();
}

function clearDisplay(){
    display.value = "";
    adjustFontSize();
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
    adjustFontSize();
}

function adjustFontSize(){
    const length = display.value.length;
    if (length <= 10){
        display.style.fontSize = "5rem";
    } else if (length <= 17){
        display.style.fontSize = "3rem";
    } else if (length <= 24){
        display.style.fontSize = "2rem";
    }
      else if (length <= 33){
        display.style.fontSize = "1.5rem";
    } else {
        display.style.fontSize = "1.2rem";
    }
}

/* =========================
KEYBOARD SUPPORT
========================= */
document.addEventListener("keydown", function(event){
    const key = event.key;
    if (!isNaN(key)) { 
        appendToDisplay(key);
    }
    else if (key === "+"  || key === "-" || key === "*" || key === "/" || key === "."){
        appendToDisplay(key);
    }
    else if (key === "Enter"){
        calculate();
    }
    else if (key === "Backspace"){
        display.value = display.value.slice(0, -1);
    }
    else if (key === "Escape"){
        clearDisplay();
    }
});