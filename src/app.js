import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {

  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
  
  let arrayMensajes = [who,action,what,when];
  let frases="";

  // for recorre el arreglo
  for(let i = 0; i < arrayMensajes.length; i++){

    let seleccionArray = arrayMensajes[i];
    let seleccionPalabra = Math.floor(Math.random() * seleccionArray.length);
    frases += seleccionArray[seleccionPalabra] + " ";
    document.getElementById("excuse").innerHTML = frases
    
};

console.log("Hello Rigo from the console!");

}
