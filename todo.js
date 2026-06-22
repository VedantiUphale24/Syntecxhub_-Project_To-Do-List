// Target the input field and the task list container
const inputEl = document.getElementById('taskInput');
const taskList = document.querySelector('.task-list');

function addTask() {
  // Validate: alert if input is empty
  if (inputEl.value === '') {
    alert('Please enter a task!');
    return;
  }

  // Create a new <li> element
  const newElement = document.createElement('li');

  // Set its content with the input value and a delete icon
  newElement.innerHTML = `
    ${inputEl.value}
    <i class="fa-solid fa-trash"></i>
  `;

  // Append the new task to the list
  taskList.appendChild(newElement);

  // Attach click listener to the delete icon
  const deleteIcon = newElement.querySelector('i');
  deleteIcon.addEventListener('click', function () {
    newElement.remove();
  });

  // Clear the input field after adding
  inputEl.value = '';

  // Keep focus on input for quick task entry
  inputEl.focus();
}

// Allow pressing Enter to add a task
inputEl.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});
