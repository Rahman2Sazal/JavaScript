

let isStudent = true;
let age= 100;

const myText= document.getElementById("myAge");
const mySubmit= document.getElementById("mySubmit");
const result=document.getElementById("result");


mySubmit.onclick=function(){
    age=myAge.value;
    age=Number(age);
    
    if(age>=16 && age<=99){
    console.log("You are old enough to drive");
    result.textContent= `You are old enough to drive`;

}
else if(age<=0)
{
    console.log("Age should be avobe 0");
     result.textContent=`Age should be above 0`;
}
else if (age>=100)
{
    console.log("You're are too old to drive")
     result.textContent=`You're are too old to drive`;

}


else{
    console.log("You are not old enough to drive")
    result.textContent=`You are not old enough to drive`;
}

}

