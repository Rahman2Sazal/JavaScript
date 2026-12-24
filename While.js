//  while loop= code will run until the condition is false
// while loop= code will run for as long as the condition is true

/*let username= "";
while (username === ""|| username=== null)
{
    username= window.prompt(`Enter your username`);
    
}
console.log(`Hello ${username}`);*/

let loggedin=false;
let username, password;

while (!loggedin)
{
    username= window.prompt(`Enter your username`);
    password= window.prompt(`Enter your password`);

    if (username==="myUsername" && password==="myPassword")
    {
        loggedin=true;
        console.log(`Your are logged in`);

    }
    else
    {
        loggedin=false;
        console.log(`Incorrect credential, please insert correct username and password`);
    }

}


