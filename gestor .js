const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const toggleTheme = document.getElementById("toggleTheme");


function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}


function loadTasks() {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
}
loadTasks();


addTaskBtn.addEventListener("click", () => {
    if (taskInput.value.trim() === "") return;

    let li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <span class="text">${taskInput.value}</span>
        <div>
            <button class="doneBtn">✔</button>
            <button class="editBtn">✏️</button>
            <button class="deleteBtn">🗑</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
    saveTasks();
});


taskList.addEventListener("click", (e) => {
    let item = e.target;

    if (item.classList.contains("deleteBtn")) {
        item.parentElement.parentElement.remove();
    }

    if (item.classList.contains("doneBtn")) {
        item.parentElement.parentElement.querySelector(".text").classList.toggle("done");
    }

    if (item.classList.contains("editBtn")) {
        let span = item.parentElement.parentElement.querySelector(".text");
        let newText = prompt("Editar tarea:", span.textContent);

        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText;
        }
    }

    saveTasks();
});


toggleTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});


if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
