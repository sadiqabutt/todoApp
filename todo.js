const form = document.getElementById('task-form');
const taskInput = document.getElementById('input_task');
const taskList = document.getElementById('task-list');
const emptyImage = document.querySelector('.empty-image');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const body = document.body;

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
  setTheme(newTheme);
});

function setTheme(theme) {
  if (theme === 'light') {
    body.classList.add('light-mode');
    themeToggleBtn.textContent = 'Switch to Dark Mode';
  } else {
    body.classList.remove('light-mode');
    themeToggleBtn.textContent = 'Switch to Light Mode';
  }
  localStorage.setItem('theme', theme);
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task;

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      const newText = prompt('Edit task:', task);
    };

  
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  emptyImage.style.display = tasks.length === 0 ? 'block' : 'none';
}

form.addEventListener('submit', (e) => {
  e.preventDefault(); 

  const text = taskInput.value.trim();
  if (text === '') return;

  tasks.push(text);
  taskInput.value = '';
  saveTasks();
  renderTasks();
});

renderTasks();

