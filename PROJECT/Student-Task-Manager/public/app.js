const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const message = document.getElementById("message");

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

function showMessage(text) {
  message.textContent = text;
}

async function loadTasks() {
  try {
    const tasks = await request("/api/tasks");
    taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
    taskList.innerHTML = "";

    if (tasks.length === 0) {
      taskList.innerHTML = '<p class="empty">No tasks yet. Add your first task above.</p>';
      return;
    }

    tasks.forEach(task => {
      const card = document.createElement("article");
      card.className = `task-card ${task.completed ? "done" : ""}`;

      const details = document.createElement("div");
      const heading = document.createElement("h3");
      const description = document.createElement("p");
      heading.textContent = task.title;
      description.textContent = task.description || "No description";
      details.append(heading, description);

      const actions = document.createElement("div");
      actions.className = "actions";

      const toggle = document.createElement("button");
      toggle.textContent = task.completed ? "Undo" : "Complete";
      toggle.addEventListener("click", async () => {
        try {
          await request(`/api/tasks/${task._id}`, {
            method: "PATCH",
            body: JSON.stringify({ completed: !task.completed })
          });
          loadTasks();
        } catch (error) {
          showMessage(error.message);
        }
      });

      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.className = "delete";
      remove.addEventListener("click", async () => {
        try {
          await request(`/api/tasks/${task._id}`, { method: "DELETE" });
          loadTasks();
        } catch (error) {
          showMessage(error.message);
        }
      });

      actions.append(toggle, remove);
      card.append(details, actions);
      taskList.append(card);
    });
  } catch (error) {
    showMessage(`${error.message}. Check that the server and MongoDB are running.`);
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  try {
    await request("/api/tasks", {
      method: "POST",
      body: JSON.stringify({
        title: titleInput.value,
        description: descriptionInput.value
      })
    });
    form.reset();
    showMessage("Task added successfully.");
    loadTasks();
  } catch (error) {
    showMessage(error.message);
  }
});

loadTasks();
