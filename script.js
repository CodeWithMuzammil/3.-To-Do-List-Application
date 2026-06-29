// ===========================
// ELEMENTS
// ===========================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ===========================
// SAVE TO LOCAL STORAGE
// ===========================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===========================
// UPDATE TASK COUNTER
// ===========================

function updateCounter() {
    const remaining = tasks.filter(task => !task.completed).length;
    taskCount.textContent = remaining;
}

// ===========================
// RENDER TASKS
// ===========================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <p class="empty">
                No tasks found.
            </p>
        `;
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task";

        li.innerHTML = `
        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}>

            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

        </div>

        <button class="delete-btn">
            <i class="fa-solid fa-trash"></i>
        </button>
        `;

        // Complete Task
        li.querySelector("input").addEventListener("change", () => {

            task.completed = !task.completed;

            saveTasks();
            renderTasks();

        });

        // Delete Task
        li.querySelector(".delete-btn").addEventListener("click", () => {

            tasks = tasks.filter(t => t !== task);

            saveTasks();
            renderTasks();

        });

        taskList.appendChild(li);

    });

    updateCounter();

}

// ===========================
// ADD TASK
// ===========================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();

}

// Button Click
addBtn.addEventListener("click", addTask);

// Press Enter
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});

// ===========================
// FILTER TASKS
// ===========================

filterBtns.forEach(button => {

    button.addEventListener("click", () => {

        filterBtns.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// ===========================
// CLEAR COMPLETED
// ===========================

clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();

});

// ===========================
// INITIAL LOAD
// ===========================

renderTasks();