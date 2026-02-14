const taskInput = document.getElementById("taskInput");
const yearInput = document.getElementById("year");
const monthInput = document.getElementById("month");
const dayInput = document.getElementById("day");
const hourInput = document.getElementById("hour");
const minuteInput = document.getElementById("minute");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

class Task {
  constructor(text, year, month, day, hour, minute) {
    this.id = Date.now();
    this.text = text;
    this.createdAt = new Date();
    this.deadline = new Date(year, month - 1, day, hour, minute);
    this.status = "active";
  }

  formatDate(date) {
    return date.toLocaleString();
  }

  render() {
    return `
      <div class="task" data-id="${this.id}" data-status="${this.status}">
        <h3>${this.text}</h3>
        <p><b>Created:</b> ${this.formatDate(this.createdAt)}</p>
        <p><b>Deadline:</b> ${this.formatDate(this.deadline)}</p>
        <p><b>Status:</b> ${this.status}</p>

        <button onclick="todo.editTask(${this.id})">Edit</button>
        <button onclick="todo.togglePause(${this.id})">
          ${this.status === "paused" ? "Resume" : "Pause"}
        </button>
        <button onclick="todo.deleteTask(${this.id})">Delete</button>
      </div>
    `;
  }
}

class TodoApp {
  constructor() { this.tasks = []; }

  addTask(text, year, month, day, hour, minute) {
    const task = new Task(text, year, month, day, hour, minute);
    this.tasks.push(task);
    this.render();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.render();
  }

  editTask(id) {
    const task = this.tasks.find(t => t.id === id);
    const newText = prompt("Edit task:", task.text);
    if (newText) task.text = newText;
    this.render();
  }

  togglePause(id) {
    const task = this.tasks.find(t => t.id === id);
    task.status = task.status === "paused" ? "active" : "paused";
    this.render();
  }

  deleteAll() { this.tasks = []; this.render(); }

  render() {
    taskList.innerHTML = "";
    this.tasks.forEach(t => { taskList.innerHTML += t.render(); });
  }
}

const todo = new TodoApp();

addBtn.addEventListener("click", () => {
  if (!taskInput.value) return;
  todo.addTask(
    taskInput.value,
    yearInput.value,
    monthInput.value,
    dayInput.value,
    hourInput.value,
    minuteInput.value
  );
  taskInput.value = "";
});

clearBtn.addEventListener("click", () => todo.deleteAll());
