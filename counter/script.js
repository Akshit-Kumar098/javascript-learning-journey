let increase = document.querySelector("#increase");
let decrease = document.querySelector("#decrease");
let reset = document.querySelector("#reset");
let count = document.querySelector("#count");

let value = 0;

increase.addEventListener("click", () => {
    if(value<10){
     value++;
    }

    count.textContent = value;
});

decrease.addEventListener("click", () => {
    if(value>0){
        value--;
    }
    count.textContent = value;
});

reset.addEventListener("click", () => {
    value = 0;
    count.textContent = value;
});