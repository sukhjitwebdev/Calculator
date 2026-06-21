let display = document.querySelector('.display');

function appendValue(text) {
    if(display.innerText === '0' || display.innerText === 'error' 
        ||display.innerText === 'Infinity')
    display.innerText = text ;
else
    display.innerText = `${display.innerText}${text}`
    ////console.log(text, typeof text);
}

function clearDisplay() {
    display.innerText = '0'
}

function calculate(){
    try {
        display.innerText = eval(display.innerText)
    } 
    catch(error) {
         display.innerText = 'error'
    }
   

}