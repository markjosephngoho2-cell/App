document.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.forEach(t => createTask(t.text, t.completed));
}

function addTask() {
  let val = document.getElementById("taskInput").value;
  if (!val.trim()) return;
  createTask(val, false);
  saveTasks();
  document.getElementById("taskInput").value = "";
}

function createTask(text, completed) {
  let li = document.createElement("li");
  li.textContent = text;
  if (completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  let btn = document.createElement("button");
  btn.textContent = "X";
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
  });

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);
}

function saveTasks() {
  let tasks = [...document.querySelectorAll("#taskList li")].map(li => ({
    text: li.childNodes[0].textContent,
    completed: li.classList.contains("completed")
  }));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
