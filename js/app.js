// DOM ELEMENT
const currentDate =document.getElementById("current-date")
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addTaskButton = document.getElementById("add-task-btn");
const activeTaskList = document.getElementById("active-task-list");
const completedTaskList = document.getElementById("completed-task-list");
const totalTaskCount = document.getElementById("total-task-count");
const activeTaskCount = document.getElementById("active-task-count");
const completedTaskCount = document.getElementById("completed-task-count");
const clearAllButton = document.getElementById("clear-all-btn");
const username = document.getElementById("username");
const userJob = document.getElementById("user-job")

// MANGGIL FUNGCION
// console.log(todoForm)
// console.log(taskInput)
// console.log(prioritySelect)
// console.log(addButton)
// console.log(completedList)
// console.log(totalTask)
// console.log(activeTask)
// console.log(doneTask)
// console.log(clearButton)

let tasks = [];

// ADD RASK
function addTask() {
  const title = taskInput.value.trim();
  if (title === "") {
    alert("Task cannot be ampty!");
    return;
  }

  const priority = prioritySelect.value;
  const task = {
    id: Date.now(),
    title: title,
    priority: priority,
    completed: false
  };
  tasks.push(task);
  updateStatistics();
  renderTasks();
  clearForm();
  saveTasks();
}

// FORM SUBMIT
todoForm.addEventListener("submit", function(event){
  event.preventDefault();
  addTask();
})

// ACTIVE TASKS
activeTaskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-check")){
    const taskId = Number(event.target.dataset.id);
    console.log(taskId);
    tasks.forEach(function(task){
      if (task.id === taskId){
        task.completed = true;
      }
    });
    renderTasks();
    updateStatistics();
    saveTasks();
  }
  if (event.target.classList.contains("btn-delete")){
    const taskId = Number(event.target.dataset.id);
    tasks = tasks.filter(function(task){   
      return task.id !== taskId;  
    });
    renderTasks();
    updateStatistics();
    saveTasks();
  }
});

// CLEAR ALL
clearAllButton.addEventListener("click", function(){
  if (tasks.length === 0){
    alert("There are no tasks to deleted.");
    return;
  }
  const isConfirmed = confirm(
    "Are you sure you want to deleted all taks?"
  );
  if (!isConfirmed) {
    return;
  }

  tasks = [];
  renderTasks();
  updateStatistics();
  saveTasks();

  alert("All tasks has ben deleted.")
});

// RENDER TASK
function renderTasks() {
  activeTaskList.innerHTML = "";
  completedTaskList.innerHTML = "";
  tasks.forEach(function (task) {
    const taskHTML = `
      <li class="todo-card">
        <div class="todo-content">
          <h3 class="todo-title">${task.title}</h3>
          <span class="priority ${task.priority}">
            ${task.priority}
          </span>
        </div>
        <div class="todo-action">
          <button class="btn-check" data-id="${task.id}">
            ✓
          </button>
          <button class="btn-delete" data-id="${task.id}">✕</button>
        </div>
      </li>
        `;
    if (task.completed === false) {
      activeTaskList.innerHTML += taskHTML;
    } else {
      completedTaskList.innerHTML += taskHTML;
    }
  });
}

// CLEAR FORM
function clearForm() {
  taskInput.value = "";
  prioritySelect.value = "medium";
}

// UPDATE STATISTIC
function updateStatistics() {
  totalTaskCount.textContent = tasks.length;
  const activeTasks = tasks.filter(function (task) {
    return task.completed === false;
  })
  const completedTasks = tasks.filter(function (task){
    return task.completed ===  true;
  })
  activeTaskCount.textContent = activeTasks.length;
  completedTaskCount.textContent = completedTasks.length;
}

// SAVE TASK
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// LOADT
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    renderTasks();
    updateStatistics();
  }
}

// loaduser
function loadUser() {
  let name = localStorage.getItem("username");
  let job = localStorage.getItem("userJob");

  if (!name) {
    name = prompt("Whats is youre name?");
    if(!name) {
      name = "Guest";
    }
    localStorage.setItem("username", name);
  }

  if (!job) {
    job = prompt("Whats is youre job?");
    if (!job) {
      job = "Productive Person";
    }
    localStorage.setItem("useJob", job);
  }
  username.textContent = name;
  userJob.textContent = job;
}

// current date
function showCurrentDate() {
  const today = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  currentDate.textContent = today.toLocaleDateString("en-US", options)
}

loadTasks();
loadUser();
showCurrentDate();