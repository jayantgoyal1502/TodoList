// Wait until the HTML document is fully loaded before running the script
document.addEventListener("DOMContentLoaded", function () {
  
  // Get references to input field, add button, and list container
  const todoInput = document.getElementById("todoInput");   // The text input for new tasks
  const addTodoBtn = document.getElementById("addTodoBtn"); // The "Add" button
  const todoList = document.getElementById("todo-list");    // The <ul> element where tasks are shown

  // Load tasks from localStorage, or start with an empty array
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Render each saved task on the page when it loads
  tasks.forEach((task) => renderTask(task));

  // When the Add button is clicked
  addTodoBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); // Remove extra spaces from input
    if (taskText === "") return;             // Do nothing if input is empty

    // Create a new task object
    const newTask = {
      id: Date.now(),        // Unique ID based on current time
      text: taskText,        // The task description
      completed: false       // New tasks start as not completed
    };

    tasks.push(newTask);     // Add the new task to our array
    renderTask(newTask);     // Display the task immediately in the list
    saveTasks();             // Save updated task list to localStorage
    todoInput.value = "";    // Clear the input field
  });

  // Function to create and display a task in the list
  function renderTask(task) {
    const li = document.createElement("li"); // Create a new list item <li>
    li.setAttribute("data-id", task.id);     // Store task ID in a data attribute

    if (task.completed) li.classList.add("completed"); // Add "completed" class if task is done

    // Add task text and delete button inside the <li>
    li.innerHTML = `
      <span>${task.text}</span>
      <button>Delete</button>
    `;

    // Event: When clicking on the <li> (but not the button), toggle completion
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return; // Ignore clicks on Delete button
      task.completed = !task.completed;          // Toggle completed status
      li.classList.toggle("completed");          // Toggle visual style
      saveTasks();                               // Save updated tasks
    });

    // Event: When clicking Delete button, remove the task
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();                       // Prevent click from reaching <li> listener
      tasks = tasks.filter((t) => t.id !== task.id); // Remove task from array
      li.remove();                                // Remove task from DOM
      saveTasks();                                // Save updated tasks
    });

    todoList.appendChild(li); // Add the new <li> to the task list in the DOM
  }

  // Save the tasks array to localStorage
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
