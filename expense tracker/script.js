let total = document.querySelector("#balance");
let income =document.querySelector("#totalIncome");
let expense = document.querySelector("#totalExpense");
let amount = document.querySelector("#amount");
let tname = document.querySelector("#name");
let type = document.querySelector("#type");
let btn = document.querySelector("#addBtn");
let ul = document.querySelector("#transactionList")
let totalbalance = 0;
let totalincome=0;
let totalexpense=0;
btn.addEventListener("click",()=>{
    if(tname.value.trim() === "" || Number(amount.value) <= 0 || type.value === ""){
    alert("Please fill all fields correctly");
    return;
    }
     let val = Number(amount.value);
     let transactionType = type.value;
     let li = document.createElement("li");
     let dltbtn = document.createElement("button")
     dltbtn.textContent="Delete";
      li.textContent = `${type.value} : ${tname.value} : ${amount.value}`
     li.append(dltbtn);
     ul.append(li);
     dltbtn.addEventListener("click",()=>{
           if(transactionType === "income"){
            totalbalance = totalbalance - val;
            totalincome = totalincome - val;
        }
          if(transactionType === "expense"){
            totalbalance = totalbalance + val;
            totalexpense = totalexpense - val;
        }

        income.textContent = totalincome;
        expense.textContent = totalexpense;
        total.textContent = totalbalance;

        li.remove();

     })
    if(type.value==="income"){
     totalbalance = totalbalance+Number(amount.value);
     totalincome = totalincome + Number(amount.value);
     income.textContent= totalincome;
     total.textContent= totalbalance;
    }
    if(type.value==="expense"){
     totalbalance = totalbalance-Number(amount.value);
     totalexpense = totalexpense + Number(amount.value);
     expense.textContent= totalexpense;
     total.textContent=totalbalance;
    }
   
    tname.value = "";
    amount.value = "";
    type.value = ""; 
})
