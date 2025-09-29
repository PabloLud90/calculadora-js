const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');

buttons.forEach((item) => {
    item.onclick = () => {
        if(item.id === 'clear'){
            display.innerText = ''; // innerText is used to set the content of the display
        }else if(item.id === 'backspace'){
            let cadena = display.innerText.toString(); // Convert the display content to a string
            display.innertext = cadena.substr(0, cadena.length - 1); // Remove the last character
        }else if(display.innerText != '' && item.id === 'equals'){
            display.innerText = eval(display.innerText); // Evaluate the expression in the display
        }else if(display.innerText === '' && item.id === 'equals'){
            display.innerText = 'Null'; // Show a message if the display is empty
            setTimeout (() => (display.innerText = ''), 2000); // Clear the message after 2 seconds
        }else{
            display.innerText += item.id; // Append the button id to the display
        }
    }
})

const toggler = document.querySelector('.theme-toggler');
const calculator = document.querySelector('.calculator');
const togglerIcon = document.querySelector('.toggler-icon');

let isDark = true;

toggler.onclick = () => {
    calculator.classList.toggle('dark');
    toggler.classList.toggle('active');
    isDark = !isDark;


    
}
