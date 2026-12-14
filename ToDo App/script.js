
let input = document.querySelector("#taskInput");
let add = document.querySelector("#addBtn");
let ul = document.querySelector("#taskList");
let taskcount = document.querySelector("#taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function updateCount() {
    taskcount.textContent = ul.children.length;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


add.addEventListener("click", (e) => {
    e.preventDefault();

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("fill the input box");
    } else {
        let li = document.createElement("li");
        let button = document.createElement("button");

        button.textContent = "delete";

        tasks.push(taskText);

        li.textContent = taskText;
        li.append(button);

        button.addEventListener("click", (e) => {
            e.stopPropagation();

            let index = tasks.indexOf(taskText);
            tasks.splice(index, 1);

            li.remove();
            saveTasks();
            updateCount();
        });

        li.addEventListener("click", () => {
            li.classList.toggle("completed");
        });

        ul.append(li);

        saveTasks();
        updateCount();

        input.value = "";
    }
});


tasks.forEach((task) => {
    let li = document.createElement("li");
    let button = document.createElement("button");

    li.textContent = task;
    button.textContent = "delete";

    li.append(button);

    button.addEventListener("click", (e) => {
        e.stopPropagation();

        let index = tasks.indexOf(task);
        tasks.splice(index, 1);

        li.remove();
        saveTasks();
        updateCount();
    });

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    ul.append(li);
});

updateCount();
