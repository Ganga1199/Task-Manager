const form = document.getElementById("todo-form");
const input = form.querySelector("input");
const tasksContainer = document.querySelector(".tasks");
const taskCounter = document.querySelector(".task-counter");
const progressBar = document.querySelector(".progress-bar");
const progressLabel = document.querySelector(".progress-label");
const filterButtons = document.querySelectorAll(".filter");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

const saveTodos = () => localStorage.setItem("todos", JSON.stringify(todos));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, checked: false, id: Date.now() });
  input.value = "";
  saveTodos();
  displayTodos();
});

const displayTodos = () => {
  tasksContainer.innerHTML = "";

  const filteredTodos = todos.filter(todo =>
    filter === "all" ? true :
    filter === "active" ? !todo.checked :
    todo.checked
  );

  filteredTodos.forEach(todo => {
    const taskEl = document.createElement("div");
    taskEl.className = `task ${todo.checked ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.checked;

    const textEl = document.createElement("p");
    textEl.className = "text";
    textEl.textContent = todo.text;

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";

    const delBtn = document.createElement("button");
    delBtn.className = "delete";
    delBtn.textContent = "Delete";

    checkbox.addEventListener("change", () => {
      todo.checked = !todo.checked;
      saveTodos();
      displayTodos();
    });

    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit your task:", todo.text);
      if (newText !== null && newText.trim() !== "") {
        todo.text = newText.trim();
        saveTodos();
        displayTodos();
      }
    });

    delBtn.addEventListener("click", () => {
      todos = todos.filter(t => t.id !== todo.id);
      saveTodos();
      displayTodos();
    });

    taskEl.append(checkbox, textEl, editBtn, delBtn);
    tasksContainer.appendChild(taskEl);
  });

  updateProgress();
};

const updateProgress = () => {
  const total = todos.length;
  const completed = todos.filter(t => t.checked).length;
  const remaining = total - completed;

  taskCounter.textContent = `${remaining} task${remaining !== 1 ? "s" : ""} remaining`;

  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
  progressBar.style.width = `${progress}%`;
  progressLabel.textContent = `${progress}%`;
};

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayTodos();
  });
});

// Initial render
displayTodos();
