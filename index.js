//console.log(`Hello World!`);
/*console.log(`I LOVE pizza!`);

window.alert(`Title size too big`);*/


document.getElementById("MyH1").textContent = `Hello!!`;
document.getElementById("MyP1").textContent = "I love pizza!!";

let username;

document.getElementById("mySubmit").onclick = function () {
  username = document.getElementById("myText").value;
    document.getElementById("MyH1").textContent = `Hello ${username}!!`;
  console.log(username);
};