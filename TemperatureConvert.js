

const textBox= document.getElementById("textBox");
const toFahrenheit= document.getElementById("toFahrenheit");
const toCelsius= document.getElementById("toCelsius");
const result1= document.getElementById("result1");
const result2= document.getElementById("result2");

toFahrenheit.checked = false;
toCelsius.checked = false;
let temp;
function convert(){
    

    if(toFahrenheit.checked){
        result1.textContent= "You selected Fahrenheit"
        temp=Number(textBox.value);
        temp= (temp* 9/5) +32;
        result2.textContent=  `The temperature in Fahrenheit is: ${temp.toFixed(2)}°`;
    }
    else if(toCelsius.checked){
        result1.textContent= "You selected toCelsius"
        temp=Number(textBox.value);
        temp= (temp-32)*(5/9);
        result2.textContent= `The temperature in Celsius is: ${temp.toFixed(2)}°`;
    }

    else{
        result.textContent= "Please select any unit to convert first"
    }


}