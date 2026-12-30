const greet= document.querySelector(".hellocontainer h1");
const input= document.querySelector(".inputcontainer input");
const btn= document.querySelector(".inputcontainer button");
const red=document.querySelector(".red");
const green=document.querySelector(".green");
const blue=document.querySelector(".blue");
const black=document.querySelector(".black");

btn.addEventListener( "click", ()=>{
  const query= input.value.trim();
  greet.textContent = `Hello, ${query}`;
});

red.addEventListener( "click", ()=>{
    red.style.backgroundColor= "red";
    red.style.color = "white";
});

green.addEventListener( "click", ()=>{
    green.style.backgroundColor= "green";
    green.style.color = "white";
});

blue.addEventListener( "click", ()=>{
    blue.style.backgroundColor= "blue";
    blue.style.color = "white";
});

black.addEventListener( "click", ()=>{
    black.style.backgroundColor= "black";
    black.style.color = "white";
});
