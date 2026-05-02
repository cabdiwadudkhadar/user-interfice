// function d(){
//   let r = document.getElementById("t").value;
//   alert("hello " + r);
// }

//     function toCelsius() {
//       let value = document.getElementById("tempInput").value;
//       let celsius = (value - 32) * 5 / 9;
//       let result = Math.floor(celsius);
//       document.getElementById("result").innerHTML =
//         "C = " + result;
//     }

//     function toFahrenheit() {
//       let value = document.getElementById("tempInput").value;
//       let fahrenheit = (value * 9 / 5) + 32;
//       let result = Math.floor(fahrenheit);
//       document.getElementById("result").innerHTML =
//         "F = " + result;
//     }
    
//    let parts = [
//       "Qaybta 1aad: Waxaa jiray wiil yar oo ku noolaa tuulo fog.",
//       "Qaybta 2aad: Wiilkaas wuxuu jeclaa waxbarashada iyo barashada computers-ka.",
//       "Qaybta 3aad: Maalin ayuu bilaabay inuu barto HTML iyo JavaScript.",
//       "Qaybta 4aad: Ugu dambayn wuxuu noqday programmer dadaal badan."
//     ];

//     let index = 0;

//     function nextPart() {
//       if (index < parts.length) {
//         document.getElementById("story").innerHTML = parts[index];
//         index++;
//       } else {
//         document.getElementById("story").innerHTML = "Sheekadii way dhammaatay";
//       }
//     }

// let username = "axmed";
// let passwerd = 123;
// let x = prompt("enter your username");
// let y = prompt("enter your passwerd");
// if(username==x && passwerd==y){
//     alert("you are correct")
// }
// else{
//     alert("you are not correct");
// }
let isOn = false;

function toggleLamp() {
  isOn = !isOn;
  document.body.classList.toggle("on", isOn);
}
// const user = document.getElementById('user')
// const pass = document.getElementById('pass')
// function btn(){
//   if(user.value !== "" || pass.value !== ""){
//     document.body.classList.add("on")
//   }
//   else{
//     document.body.classList.remove("on")
//   }
// }
user.addEventListener("input" , btn);
pass.addEventListener("input" , btn);
const correctuser = "sakariye";
const correctpass = '1234';
function ptn(){
  const user = document.getElementById('user').value;
  const pass = document.getElementById('pass').value;
  const btn = document.getElementById('btn');
  if(user === correctuser && pass === correctpass){
    alert('YOU ARE CORRECT');
  }
  else{
    alert('YOU ARE NOT CORRECT')
  }
}