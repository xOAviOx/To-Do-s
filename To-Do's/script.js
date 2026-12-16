const STORAGE_KEY = "todo-list-v1";
const form = document.querySelector(".input-area");
const inputText = document.querySelector("#todo-input");
const taskContainer = document.querySelector(".task-container");
const emptyState = document.querySelector(".empty-state");
const taskCount = document.querySelector(".task-count");
const storageStatus = document.querySelector(".storage-status");

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((task) => task && typeof task.text === "string")
      .map((task) => ({
        text: task.text.trim().slice(0, 200),
        completed: task.completed === true,
      }))
      .filter((task) => task.text);
  } catch {
    return [];
  }
}

let tasks = loadTasks();

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    storageStatus.hidden = true;
  } catch {
    storageStatus.hidden = false;
  }
}

function renderTasks() {
  taskContainer.replaceChildren();
  emptyState.hidden = tasks.length > 0;
  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} remaining · ${tasks.length} total`;

  tasks.forEach((task, index) => {
    const row = document.createElement("div");
    row.className = "task";
    row.classList.toggle("completed", task.completed);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete ${task.text}`);
    checkbox.addEventListener("change", () => {
      tasks[index].completed = checkbox.checked;
      row.classList.toggle("completed", checkbox.checked);
      taskCount.textContent = `${tasks.filter((item) => !item.completed).length} remaining · ${tasks.length} total`;
      saveTasks();
    });

    const label = document.createElement("p");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
      saveTasks();
    });

    row.append(checkbox, label, deleteButton);
    taskContainer.append(row);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = inputText.value.trim();
  if (!text) return;
  tasks.unshift({ text: text.slice(0, 200), completed: false });
  inputText.value = "";
  renderTasks();
  saveTasks();
  inputText.focus();
});

renderTasks();
