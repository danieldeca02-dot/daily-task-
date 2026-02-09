let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const today = new Date().toDateString();
const lastDay = localStorage.getItem("lastDay");

if (lastDay !== today) {
  tasks = tasks.map(t => ({ ...t, done: false }));
  localStorage.setItem("lastDay", today);
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("newTask");
  if (!input.value) return;

  tasks.push({ text: input.value, done: false });
  input.value = "";
  save();
  render();
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => {
      task.done = checkbox.checked;
      save();
    };

    li.appendChild(checkbox);
    li.append(task.text);
    list.appendChild(li);
  });
}

render();