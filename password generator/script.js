let password= document.querySelector("#password");
let createpass= document.querySelector("#generate")
let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
let container=document.querySelector(".container")
let copy = document.createElement("button");
copy.textContent="copy password";
container.append(copy);


createpass.addEventListener("click",()=>{
    let ans="";
    for(let i=0;i<8;i++){
         let pass = Math.floor(Math.random()*characters.length)
         ans=ans+characters[pass];
    }
    console.log(ans);
    password.value=ans;
})
copy.addEventListener("click",()=>{
 navigator.clipboard.writeText(password.value)
})