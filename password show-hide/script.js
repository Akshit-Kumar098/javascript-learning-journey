let show = document.querySelector("#show")
// let hide= document.querySelector("#hide")
let input = document.querySelector("#password")

// show.addEventListener("click",()=>{
//     input.type = "text";
// })
// hide.addEventListener("click",()=>{
//     input.type="password";
// })

show.addEventListener("click",()=>{
    if(input.type==="password"){
        input.type="text";
        show.innerText = "Hide";
    }
    else{
        input.type="password"
        show.innerText = "Show";
    }
})

