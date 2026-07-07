const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;
  
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="completeBtn">Done</button>
    <button class="deleteBtn">Delete</button>
  `;
  
  // Delete button logic - idhe click cheste task pothadi
  li.querySelector('.deleteBtn').addEventListener('click', function() {
    li.remove();
  });
  // Complete button logic
li.querySelector('.completeBtn').addEventListener('click', function() {
    li.classList.toggle('completed');
});
  taskList.appendChild(li);
  taskInput.value = '';
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});
