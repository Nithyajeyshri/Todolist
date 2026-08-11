let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span class="task-text" onclick="completeTask(${index})">
                ${task.text}
            </span>

            <button class="delete-btn" onclick="deleteTask(${index})">
                ❌
            </button>
        `;

        taskList.appendChild(li);
    });

    updateCount();
}

function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    input.value = "";

    saveTasks();

    displayTasks();
}

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}

function clearAll() {

    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    if (confirm("Are you sure you want to clear all tasks?")) {

        tasks = [];

        saveTasks();

        displayTasks();
    }
}

function updateCount() {

    const count = document.getElementById("taskCount");

    const remaining = tasks.filter(
        task => !task.completed
    ).length;

    count.textContent =
        remaining + (remaining === 1 ? " Task Left" : " Tasks Left");
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

document.getElementById("taskInput").addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {
            addTask();
        }
    }
);

displayTasks();