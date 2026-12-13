
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
    console.log("Could not load saved tasks:", error);
}
const input = document.getElementById("input");
const addtask = document.getElementById("addtask");
const usertask = document.getElementById("usertask");

function addTaskToPage(taskObj) {
    const task = document.createElement("li");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = taskObj.done;

    const span = document.createElement("span");
    span.textContent = taskObj.text;

    if (taskObj.done) {
        span.style.textDecoration = "line-through";
    }

    const dltBtn = document.createElement("button");
    dltBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    

    task.appendChild(check);
    task.appendChild(span);
    task.appendChild(dltBtn);
    usertask.appendChild(task);
}
function toDo() {
    if (input.value.trim() === "") {
        return;
    }
    addTaskToPage({ text: input.value, done: false });
    tasks.push({ text: input.value, done: false });
    saveTask();
    input.value = "";
}
function toggleTask(event) {
    const li = event.target.parentElement;
    const position = Array.from(usertask.children).indexOf(li);
    tasks[position].done = event.target.checked;
    saveTask();

    if (event.target.checked) {
        event.target.nextElementSibling.style.textDecoration = "line-through";
    } else {
        event.target.nextElementSibling.style.textDecoration = "none";
    }
}
function deleteTask(event) {
    if (event.target.tagName === "BUTTON") {
        const li = event.target.parentElement;
        const position = Array.from(usertask.children).indexOf(li);
        tasks.splice(position, 1);
        li.remove();
        saveTask();
    }
}
function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
addtask.addEventListener("click", toDo);
usertask.addEventListener("change", toggleTask);
usertask.addEventListener("click", deleteTask);

for (const savedText of tasks) {
    addTaskToPage(savedText);
}
