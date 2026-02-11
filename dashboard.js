const TASKS_STORAGE_KEY = "id_dashboard_tasks";
const HABITS_STORAGE_KEY = "id_dashboard_habits";

const defaultHabits = [
  { id: "code", label: "1 час кода" },
  { id: "english", label: "15 минут английского" },
  { id: "reading", label: "10 минут чтения" },
];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const habitList = document.getElementById("habit-list");
const summaryTasks = document.getElementById("summary-tasks");
const summaryHabits = document.getElementById("summary-habits");

let tasks = loadFromStorage(TASKS_STORAGE_KEY, []);
let habits = loadFromStorage(HABITS_STORAGE_KEY, defaultHabits.map(h => ({ ...h, done: false })));

function renderTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";

  if (!tasks.length) {
    const li = document.createElement("li");
    li.className = "contact-link";
    li.textContent = "Пока задач нет — добавьте первую.";
    taskList.appendChild(li);
    updateSummary();
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "contact-list-item";

    const label = document.createElement("label");
    label.className = "contact-link";
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.gap = "0.5rem";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = !!task.done;
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      saveToStorage(TASKS_STORAGE_KEY, tasks);
      updateSummary();
    });

    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.done) {
      span.style.opacity = "0.7";
      span.style.textDecoration = "line-through";
    }

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-outline";
    removeBtn.textContent = "×";
    removeBtn.style.padding = "0.2rem 0.6rem";
    removeBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveToStorage(TASKS_STORAGE_KEY, tasks);
      renderTasks();
    });

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    li.appendChild(removeBtn);
    taskList.appendChild(li);
  });

  updateSummary();
}

function renderHabits() {
  if (!habitList) return;
  habitList.innerHTML = "";

  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    li.className = "contact-list-item";

    const label = document.createElement("label");
    label.className = "contact-link";
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.justifyContent = "space-between";
    label.style.gap = "0.5rem";

    const span = document.createElement("span");
    span.textContent = habit.label;

    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.checked = !!habit.done;
    toggle.addEventListener("change", () => {
      habits[index].done = toggle.checked;
      saveToStorage(HABITS_STORAGE_KEY, habits);
      updateSummary();
    });

    label.appendChild(span);
    label.appendChild(toggle);
    li.appendChild(label);
    habitList.appendChild(li);
  });

  updateSummary();
}

function updateSummary() {
  if (summaryTasks) {
    const totalTasks = tasks.length;
    const doneTasks = tasks.filter((t) => t.done).length;
    summaryTasks.textContent = `${doneTasks} выполнено из ${totalTasks}`;
  }

  if (summaryHabits) {
    const totalHabits = habits.length;
    const doneHabits = habits.filter((h) => h.done).length;
    summaryHabits.textContent = `${doneHabits} выполнено из ${totalHabits}`;
  }
}

if (taskForm && taskInput) {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = taskInput.value.trim();
    if (!value) return;

    tasks.push({ text: value, done: false });
    saveToStorage(TASKS_STORAGE_KEY, tasks);
    taskInput.value = "";
    renderTasks();
  });
}

renderTasks();
renderHabits();

