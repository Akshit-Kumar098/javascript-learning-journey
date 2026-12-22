let start = document.querySelector("#start")
let stop = document.querySelector("#pause")
let reset = document.querySelector("#reset")
let time = document.querySelector("#time")
let seconds = 0;
let minutes = 0;
let timer = null;

start.addEventListener("click",()=>{
    if (timer !== null) return;
   timer = setInterval(()=>{
        seconds++;     
         if(seconds===60){
            minutes++;
            seconds=0;
          }
          time.textContent = String(minutes).padStart(2, "0")
    + ":" + String(seconds).padStart(2, "0");
    },1000)
})

reset.addEventListener("click",()=>{
         clearInterval(timer);
        seconds=0;
          minutes = 0;
          time.textContent = "00:00";
})

stop.addEventListener("click",()=>{
      clearInterval(timer)
      timer = null;
})
