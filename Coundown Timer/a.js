let timer = document.querySelector("#timer");
let start = document.querySelector("#start");
let pause = document.querySelector("#pause");
let reset = document.querySelector("#reset");
let count = 60;
let interval = null;

start.addEventListener("click",()=>{
        if(interval===null){
          interval=setInterval(()=>{
            count--;
            timer.innerText=count;
            if(count<=0){
              clearInterval(interval);
               interval = null;
            }
          },1000)
        }
})
pause.addEventListener("click",()=>{
          clearInterval(interval);
          interval=null;
});
reset.addEventListener("click",()=>{
  clearInterval(interval);
    interval = null;
    count = 60;
    timer.innerText = 60;

})


