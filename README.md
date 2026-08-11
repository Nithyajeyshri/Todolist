# Ex03 To-Do List using JavaScript
## Date:11-08-2026
## AIM:
To create a To-do Application with all features using JavaScript.

## ALGORITHM:
### STEP 1
Build the HTML structure (index.html).

### STEP 2
Style the App (style.css).

### STEP 3
Plan the features the To-Do App should have.

### STEP 4
Create a To-do application using Javascript.

### STEP 5
Add functionalities.

### STEP 6
Test the App.

### STEP 7
Open the HTML file in a browser to check layout and functionality.

### STEP 8
Fix styling issues and refine content placement.

### STEP 9
Deploy the website.

### STEP 10
Upload to GitHub Pages for free hosting.

## PROGRAM:
```
html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Colorful To-Do List</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="todo-container">

        <h1>✨ My To-Do List ✨</h1>
        <p class="subtitle">Plan it. Do it. Done! 🚀</p>

        <div class="input-box">
            <input type="text" id="taskInput" placeholder="What do you need to do?">
            <button onclick="addTask()">➕ Add</button>
        </div>

        <div class="task-info">
            <span id="taskCount">0 Tasks</span>
            <button class="clear-btn" onclick="clearAll()">🗑 Clear All</button>
        </div>

        <ul id="taskList"></ul>

    </div>

    <script src="script.js"></script>

</body>
</html>  

css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

    background: linear-gradient(
        135deg,
        #ff9a9e,
        #fad0c4,
        #a18cd1,
        #84fab0
    );

    background-size: 400% 400%;
    animation: backgroundMove 10s ease infinite;
}

@keyframes backgroundMove {
    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }

    100% {
        background-position: 0% 50%;
    }
}

.todo-container {
    width: 430px;
    padding: 30px;
    border-radius: 25px;

    background: rgba(255, 255, 255, 0.92);

    box-shadow:
        0 15px 40px rgba(0, 0, 0, 0.25);

    backdrop-filter: blur(10px);
}

h1 {
    text-align: center;
    color: #6a11cb;
    margin-bottom: 8px;
}

.subtitle {
    text-align: center;
    color: #777;
    margin-bottom: 25px;
}

.input-box {
    display: flex;
    gap: 10px;
}

input {
    flex: 1;
    padding: 14px;
    border: 2px solid #d9b3ff;
    border-radius: 12px;
    outline: none;
    font-size: 15px;
}

input:focus {
    border-color: #8e2de2;
    box-shadow: 0 0 8px #d8aaff;
}

.input-box button {
    border: none;
    padding: 12px 16px;
    border-radius: 12px;

    background: linear-gradient(
        135deg,
        #8e2de2,
        #ff4ecd
    );

    color: white;
    font-weight: bold;
    cursor: pointer;
}

.input-box button:hover {
    transform: scale(1.05);
}

.task-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0 15px;
}

#taskCount {
    color: #6a11cb;
    font-weight: bold;
}

.clear-btn {
    border: none;
    padding: 8px 12px;
    border-radius: 8px;
    background: #ff5c5c;
    color: white;
    cursor: pointer;
}

.clear-btn:hover {
    background: #e60000;
}

ul {
    list-style: none;
}

li {
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 13px 15px;
    margin-bottom: 10px;

    border-radius: 12px;

    background: linear-gradient(
        90deg,
        #fceabb,
        #f8b500
    );

    color: #333;
    font-weight: 500;

    animation: slideIn 0.3s ease;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-20px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

li.completed {
    background: linear-gradient(
        90deg,
        #84fab0,
        #8fd3f4
    );

    text-decoration: line-through;
    opacity: 0.7;
}

.task-text {
    flex: 1;
    cursor: pointer;
}

.delete-btn {
    border: none;
    background: #ff416c;
    color: white;

    padding: 7px 10px;
    border-radius: 8px;

    cursor: pointer;
}

.delete-btn:hover {
    background: #d90429;
}

@media (max-width: 500px) {
    .todo-container {
        width: 90%;
    }

    .input-box {
        flex-direction: column;
    }

    .input-box button {
        width: 100%;
    }
}

js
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

```
## OUTPUT:
![alt text](<Screenshot 2026-08-11 134307.png>)
## RESULT:
The program for creating To-do list using JavaScript is executed successfully.
