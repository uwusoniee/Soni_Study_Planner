let total = 0;

function addTask() {
  let task = document.getElementById("taskInput").value;
  let hours = parseFloat(document.getElementById("hoursInput").value);

  if (!task || isNaN(hours)) {
    alert("Enter valid task and hours");
    return;
  }

  let li = document.createElement("li");

  // Checkbox
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.onchange = function() {
    li.style.textDecoration = checkbox.checked ? "line-through" : "none";
  };
  li.appendChild(checkbox);

  // Task text
  li.appendChild(document.createTextNode(` ${task} - ${hours} hours `));

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function() {
    li.remove();
    total -= hours;
    document.getElementById("totalHours").innerText = total;
  };
  li.appendChild(deleteBtn);

  // Add to list
  document.getElementById("taskList").appendChild(li);

  // Update total hours
  total += hours;
  document.getElementById("totalHours").innerText = total;

  // Motivational message
  let message = document.getElementById("message");
  message.innerText = total >= 5
    ? `🌟 Amazing! You've studied ${total} hours today! 🌟`
    : "Keep going, You added a task!";

  // Clear inputs
  document.getElementById("taskInput").value = "";
  document.getElementById("hoursInput").value = "";
}
