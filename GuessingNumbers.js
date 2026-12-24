import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const min =1;
const max= 100;
const answer = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(answer)

const rl = readline.createInterface({ input, output });


let attepmts = 0;
let guess
let running = true;

 console.log(`Guess a number between ${min} & ${max}`)

while (running){

   
    const rawInput = await rl.question(`: `);
    let guess = Number(rawInput.trim());
    attepmts++ ;

    if (isNaN(guess))

    {
        console.log(`This is not a number, plese enter  a valid number`)
       let guess = Number(rawInput.trim());
    }
    else if (guess< min || guess>max)
    {
        console.log(`Guess a number between ${min} & ${max}`)
        let guess = Number(rawInput.trim());

    }
    else
    {
        

        if (guess < answer)
        {
            console.log(`Too low, try again`);
            let guess = Number(rawInput.trim());
        }
        else if (guess > answer)
        {
            console.log(`Too high,  try again`);
            let guess = Number(rawInput.trim());
        }
        else 
        {
            console.log(`Congratulations!!! You've guessed correctly!!\nIt took you ${attepmts} number of attepmts`)
            rl.close();
            running=false;

        }
    }


}