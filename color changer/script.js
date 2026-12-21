let red = document.querySelector("#red")
let blue = document.querySelector("#blue")
let green = document.querySelector("#green")
let reset = document.querySelector("#reset")
let random = document.createElement("button")
let colors = ["red", "blue", "green", "yellow", "pink", "purple"];

document.body.append(random);
random.innerText="Random";

red.addEventListener("click",()=>{
document.body.style.backgroundColor="red";
})
blue.addEventListener("click",()=>{
document.body.style.backgroundColor="blue";
})
green.addEventListener("click",()=>{
document.body.style.backgroundColor="green";
})
reset.addEventListener("click",()=>{
document.body.style.backgroundColor="";
})
random.addEventListener("click",()=>{
    let index = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor=colors[index];
})