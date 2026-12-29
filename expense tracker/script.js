let total = document.querySelector("#balance");
let income = document.querySelector("#totalIncome");
let expense = document.querySelector("#totalExpense");
let amount = document.querySelector("#amount");
let tname = document.querySelector("#name");
let type = document.querySelector("#type");
let btn = document.querySelector("#addBtn");
let ul = document.querySelector("#transactionList");

let totalbalance = 0;
let totalincome = 0;
let totalexpense = 0;

let Arr = JSON.parse(localStorage.getItem("expenses")) || [];


Arr.forEach((val) => {

    let valu = val.amount;

    let li = document.createElement("li");
    let dltbtn = document.createElement("button");

    dltbtn.textContent = "Delete";
    li.textContent = `${val.name} : ${val.amount} : ${val.type}`;

    li.append(dltbtn);
    ul.append(li);

    if (val.type === "income") {
        totalbalance = totalbalance + valu;
        totalincome = totalincome + valu;
    }

    if (val.type === "expense") {
        totalbalance = totalbalance - valu;
        totalexpense = totalexpense + valu;
    }

    dltbtn.addEventListener("click", () => {

        if (val.type === "income") {
            totalbalance = totalbalance - valu;
            totalincome = totalincome - valu;
        }

        if (val.type === "expense") {
            totalbalance = totalbalance + valu;
            totalexpense = totalexpense - valu;
        }

        Arr.splice(Arr.indexOf(val), 1);

        localStorage.setItem("expenses", JSON.stringify(Arr));

        income.textContent = totalincome;
        expense.textContent = totalexpense;
        total.textContent = totalbalance;

        li.remove();

    });

});

income.textContent = totalincome;
expense.textContent = totalexpense;
total.textContent = totalbalance;



btn.addEventListener("click", () => {

    if (tname.value.trim() === "" ||
        Number(amount.value) <= 0 ||
        type.value === "") {

        alert("Please fill all fields correctly");
        return;
    }

    let transaction = {
        name: tname.value,
        amount: Number(amount.value),
        type: type.value
    };

    Arr.push(transaction);

    localStorage.setItem("expenses", JSON.stringify(Arr));

    console.log(Arr);

    let val = Number(amount.value);
    let transactionType = type.value;

    let li = document.createElement("li");
    let dltbtn = document.createElement("button");

    dltbtn.textContent = "Delete";
    li.textContent = `${transaction.name} : ${transaction.amount} : ${transaction.type}`;

    li.append(dltbtn);
    ul.append(li);

    dltbtn.addEventListener("click", () => {

        if (transactionType === "income") {
            totalbalance = totalbalance - val;
            totalincome = totalincome - val;
        }

        if (transactionType === "expense") {
            totalbalance = totalbalance + val;
            totalexpense = totalexpense - val;
        }

        Arr.splice(Arr.indexOf(transaction), 1);

        localStorage.setItem("expenses", JSON.stringify(Arr));

        income.textContent = totalincome;
        expense.textContent = totalexpense;
        total.textContent = totalbalance;

        li.remove();

    });

    if (type.value === "income") {

        totalbalance = totalbalance + Number(amount.value);
        totalincome = totalincome + Number(amount.value);

        income.textContent = totalincome;
        total.textContent = totalbalance;

    }

    if (type.value === "expense") {

        totalbalance = totalbalance - Number(amount.value);
        totalexpense = totalexpense + Number(amount.value);

        expense.textContent = totalexpense;
        total.textContent = totalbalance;

    }

    tname.value = "";
    amount.value = "";
    type.value = "";

});