// main container
const mainContainer = document.getElementById("main");
mainContainer.className = "main";

// header
const header = document.createElement("p");
header.className = "header_title";
header.textContent = "To Do List";
mainContainer.appendChild(header);

// input container
const inputContainer = document.createElement("div");
inputContainer.className = "input_container";
mainContainer.appendChild(inputContainer);

// input field
const input = document.createElement("input");
input.className = "input";
input.placeholder = "Enter a new task...";
inputContainer.appendChild(input);

// add button
const addButton = document.createElement("div");
addButton.className = "add_Button";
addButton.textContent = "add";
inputContainer.appendChild(addButton);

// task container
const taskContainer = document.createElement("div");
taskContainer.className = "task_container";
mainContainer.appendChild(taskContainer);

// count container with clear completed button
const totalContainer = document.createElement("div");
totalContainer.className = "flex";
mainContainer.appendChild(totalContainer);

// count text span
const countTextSpan = document.createElement("span");
totalContainer.appendChild(countTextSpan);

// clear completed button
const clearCompletedBtn = document.createElement("button");
clearCompletedBtn.textContent = "Clear Completed";
totalContainer.appendChild(clearCompletedBtn);

// update counts
const calculateCount = () => {
  const totalTaskCount = taskContainer.childNodes.length;
  const completedTaskCount = taskContainer.querySelectorAll(".task_label.completed").length;
  countTextSpan.textContent = `${completedTaskCount} of ${totalTaskCount} tasks completed`;
};

// create a new task item element
const createTaskItem = (taskText) => {
  const item = document.createElement("div");
  item.className = "item_container";

  // ✅ Real checkbox
  const completeCheckbox = document.createElement("input");
  completeCheckbox.type = "checkbox";
  completeCheckbox.className = "task_checkbox";
  completeCheckbox.title = "Mark task complete";
  item.appendChild(completeCheckbox);

  const taskLabel = document.createElement("div");
  taskLabel.textContent = taskText;
  taskLabel.className = "task_label";
  item.appendChild(taskLabel);

  // checkbox toggle completed state
  completeCheckbox.addEventListener("change", () => {
    const completed = completeCheckbox.checked;
    taskLabel.classList.toggle("completed", completed);
    calculateCount();
  });

  // delete button
  const deleteMark = document.createElement("div");
  deleteMark.className = "delete_button";
  deleteMark.textContent = "delete";
  item.appendChild(deleteMark);

  // delete task
  deleteMark.addEventListener("click", () => {
    taskContainer.removeChild(item);
    calculateCount();
  });

  return item;
};

// add task function
const onClick = () => {
  const value = input.value.trim();
  if (!value) return;
  const taskItem = createTaskItem(value);
  taskContainer.appendChild(taskItem);
  input.value = "";
  calculateCount();
};

// add button click event
addButton.addEventListener("click", onClick);

// clear completed button event
clearCompletedBtn.addEventListener("click", () => {
  const completedTasks = taskContainer.querySelectorAll(".task_label.completed");
  completedTasks.forEach(taskLabel => {
    const item = taskLabel.parentElement;
    if (item && item.parentElement === taskContainer) {
      taskContainer.removeChild(item);
    }
  });
  calculateCount();
});
