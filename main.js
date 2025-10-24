function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');

  if (taskInput.value.trim() === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
        <span onclick="this.parentElement.classList.toggle('completed')">
          ${taskInput.value}
        </span>
        <button onclick="this.parentElement.remove()">✖</button>
      `;
  taskList.appendChild(li);

  taskInput.value = '';
}
