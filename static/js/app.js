
const API_URL = "/api/tasks";

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Retrieve tasks from the Flask API
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not retrieve tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);
        updateSummary(tasks);

    } catch (error) {
        console.error("Error loading tasks:", error);
        taskList.textContent = "Unable to load tasks. Please try again.";
    }
}


// Update dashboard statistics
function updateSummary(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pending = tasks.filter(
        task => task.status !== "Completed"
    ).length;

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("pending-tasks").textContent = pending;
    document.getElementById("completed-tasks").textContent = completed;
}


// Display tasks
function displayTasks(tasks) {
    taskList.replaceChildren();

    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No tasks yet. Add your first task above!";
        taskList.appendChild(message);
        return;
    }

    tasks.forEach(task => {
        const taskCard = document.createElement("div");
        taskCard.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "No description";

        const dueDate = document.createElement("p");
        dueDate.textContent = task.due_date
            ? `Due date: ${task.due_date}`
            : "No due date";

        const status = document.createElement("span");
        status.textContent = task.status;
        status.className = "task-status";

        if (task.status === "Completed") {
            status.classList.add("completed");
            taskCard.classList.add("completed-task");
        }

        // Task action buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn-edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = task.id;

        const completeButton = document.createElement("button");

        if (task.status === "Completed") {
            completeButton.textContent = "Mark Pending";
        } else {
            completeButton.textContent = "Complete";
        }

        completeButton.className = "btn-complete";
        completeButton.dataset.action = "toggle";
        completeButton.dataset.id = task.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "btn-delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        actions.append(editButton, completeButton, deleteButton);

        taskCard.append(title, description, dueDate, status, actions);
        taskList.appendChild(taskCard);
    });
}


// Create a task
taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskData = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        due_date: document.getElementById("due-date").value
    };

    if (!taskData.title) {
        alert("Please enter a task title.");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Could not create task");
        }

        taskForm.reset();
        await loadTasks();

    } catch (error) {
        console.error("Error creating task:", error);
        alert(error.message);
    }
});


// Handle task buttons using event delegation
taskList.addEventListener("click", async function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const taskId = button.dataset.id;
    const action = button.dataset.action;

    try {
        // Get the latest task details
        const response = await fetch(API_URL);
        const tasks = await response.json();

        const task = tasks.find(item => String(item.id) === taskId);

        if (!task) {
            throw new Error("Task not found");
        }

        if (action === "delete") {
            const confirmed = confirm(
                `Are you sure you want to delete "${task.title}"?`
            );

            if (!confirmed) return;

            const deleteResponse = await fetch(`${API_URL}/${taskId}`, {
                method: "DELETE"
            });

            if (!deleteResponse.ok) {
                throw new Error("Could not delete task");
            }

            await loadTasks();
        }

        if (action === "toggle") {
            const newStatus = task.status === "Completed"
                ? "Pending"
                : "Completed";

            await updateTask(taskId, {
                ...task,
                status: newStatus
            });
        }

        if (action === "edit") {
            const newTitle = prompt("Task title:", task.title);

            if (newTitle === null) return;

            if (!newTitle.trim()) {
                alert("Task title cannot be empty.");
                return;
            }

            const newDescription = prompt(
                "Task description:",
                task.description || ""
            );

            if (newDescription === null) return;

            const newDueDate = prompt(
                "Due date (YYYY-MM-DD):",
                task.due_date || ""
            );

            if (newDueDate === null) return;

            await updateTask(taskId, {
                ...task,
                title: newTitle.trim(),
                description: newDescription.trim(),
                due_date: newDueDate
            });
        }

    } catch (error) {
        console.error("Task action failed:", error);
        alert(error.message);
    }
});


// Update an existing task
async function updateTask(taskId, taskData) {
    const response = await fetch(`${API_URL}/${taskId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Could not update task");
    }

    await loadTasks();
}


// Load tasks when the page opens
loadTasks();
