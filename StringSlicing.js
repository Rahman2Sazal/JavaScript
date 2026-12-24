const fullname= "Mahfuzur Rahman" ;
//let firstname = fullname.slice(0, 8);
//console.log(firstname);


let firstname= fullname.slice(0, fullname.indexOf(" "));
console.log(firstname);
let lastname= fullname.slice(fullname.indexOf(" "));
console.log(lastname);


const email= "mahfuzurrahman@gmail.com";

let userId= email.slice(0, email.indexOf("@"));
let domain= email.slice(email.indexOf("@")+1kkk);

console.log(userId);
console.log(domain);