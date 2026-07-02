function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Please enter a task and select a date.");
    return;
  }

  const list = document.getElementById("todoList");

  const item = document.createElement("div");
  item.className = "todo-item";

  const taskName = document.createElement("span");
  taskName.className = "task-name";
  taskName.textContent = task;

  const taskDate = document.createElement("span");
  taskDate.className = "task-date";
  taskDate.textContent = date;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    list.removeChild(item);
  };

  item.appendChild(taskName);
  item.appendChild(taskDate);
  item.appendChild(deleteBtn);
  list.appendChild(item);

  taskInput.value = "";
  dateInput.value = "";
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});
