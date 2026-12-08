let input = document.querySelector("#taskInput");
let add=document.querySelector("#addBtn");
let ul=document.querySelector("#taskList");
let taskcount=document.querySelector("#taskCount");



add.addEventListener("click",(e)=>{
    let li = document.createElement("li");
    
    e.preventDefault();
    
    if(input.value.trim()===""){
      alert("fill the input box")
    }
    else{
   let button=document.createElement("button");
    button.textContent="delete";
    button.addEventListener("click",(e)=>{
        e.stopPropagation();
        li.remove();
        taskcount.textContent = ul.children.length;
    })
    li.textContent=input.value;
    li.append(button)
    li.addEventListener("click",()=>{
           li.classList.toggle("completed")
    })
    ul.append(li);
   taskcount.textContent = ul.children.length;

    input.value="";
    }

})

 
