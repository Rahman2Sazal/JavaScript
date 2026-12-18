// ternary operator = a shortcut to if{} and else{} statements
//                                  helps to assign a variable based on a condition
//                                  condition ? codeIfTrue : codeIfFalse;


let age=52

age >=18? console.log("You are an adult"): console.log("You are a minor");

let time =9
let message = time >=12? "Good afternoon": "Good morning";
console.log(message);


let purchaseAmount= 102
let discount= purchaseAmount >=100 ? 10:0;

console.log(`Your discount amount is ${discount}%`);
console.log(`Your purchase amount is $${purchaseAmount-(purchaseAmount*discount/100)}`);
