const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo");
const columns = document.querySelectorAll(".column");
const lists = document.querySelectorAll(".task-list");

let draggedTask = null;

// Ek card banao aur list me daalo
function createTask(text, list) {
    const task = document.createElement("div");
    task.classList.add("task");
    task.draggable = true;

    const title = document.createElement("span");
    title.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "✕";

    deleteBtn.addEventListener("click", function () {
        task.remove();
        saveTasks();
    });

    task.addEventListener("dragstart", function () {
        draggedTask = task;
    });

    task.addEventListener("dragend", function () {
        draggedTask = null;
    });

    task.appendChild(title);
    task.appendChild(deleteBtn);
    list.appendChild(task);
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    createTask(text, todoList);
    taskInput.value = "";
    saveTasks();
}

// Har list ke tasks browser me save karo
function saveTasks() {
    const data = {};

    lists.forEach(function (list) {
        const titles = list.querySelectorAll(".task span");
        data[list.id] = Array.from(titles, function (title) {
            return title.textContent;
        });
    });

    localStorage.setItem("kanbanTasks", JSON.stringify(data));
}

// Page khulne pe saved tasks wapas lao
function loadTasks() {
    const data = JSON.parse(localStorage.getItem("kanbanTasks")) || {};

    lists.forEach(function (list) {
        (data[list.id] || []).forEach(function (text) {
            createTask(text, list);
        });
    });
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") addTask();
});

columns.forEach(function (column) {
    column.addEventListener("dragover", function (event) {
        event.preventDefault();
    });

    column.addEventListener("drop", function (event) {
        event.preventDefault();
        if (draggedTask) {
            column.querySelector(".task-list").appendChild(draggedTask);
            saveTasks();
        }
    });
});

loadTasks();