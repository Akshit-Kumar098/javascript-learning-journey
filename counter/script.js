let increase = document.querySelector("#increase");
let decrease = document.querySelector("#decrease");
let reset = document.querySelector("#reset");
let count = document.querySelector("#count");

let value = 0;
decrease.disabled = true;

increase.addEventListener("click", () => {
    value++;
    count.textContent = value;

    decrease.disabled = false;

    if(value === 10){
        increase.disabled = true;
    }
});

decrease.addEventListener("click", () => {
    value--;
    count.textContent = value;

    increase.disabled = false;

    if(value === 0){
        decrease.disabled = true;
    }
});

reset.addEventListener("click", () => {
    value = 0;
    count.textContent = value;
    increase.disabled = false;
    decrease.disabled = true;
});