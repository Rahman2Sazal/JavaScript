const min=1;
const max=6;
const myRandom= document.getElementById("myRandomBtn");
const myLabel= document.getElementById("myLabel");

let randomNum;


myRandom.onclick= function(){
    randomNum= Math.floor(Math.random()*max)+min;
    myLabel.textContent=randomNum;
}

console.log(randomNum);