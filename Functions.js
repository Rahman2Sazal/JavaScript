//  Functions = Set of resuable code
//              create the code once, use it anytime you want
//              We call the function to execute the fuction (perform the fuction task)



function happyBirthday()
{
    console.log(`Happy birthday to you!`);
    console.log(`Happy birthday to you!`);
    console.log(`Happy birthday dear ${userName}!`)
    console.log(`Happy birthday to you!`);
    console.log(`You're ${age} years old!`);
}

var userName= "Spongebob";
var age= 30;

happyBirthday()


function add(x,  y){
    return x+y;
}

function substract(x,  y){
    return x-y;
}

function multiply(x,  y){
    return x*y;
}

function devide(x,  y){
    return x/y;
}


function isEven(number){
    if (number%2===0)
        return true;
    else 
        return false;

}


function isEven2(number){
    
    return number % 2 === 0 ? true : false;
}

console.log(isEven(16));
console.log(isEven(15));