"use strict";

const STORAGE_KEY = "daymark.tasks.v1";
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const clearCompletedButton = document.querySelector("#clear-completed");
const storageMessage = document.querySelector("#storage-message");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const countElements = {
  all: document.querySelector("#all-count"),
  active: document.querySelector("#active-count"),
  completed: document.querySelector("#completed-count"),
};

let activeFilter = "all";
let storageAvailable = true;
let tasks = loadTasks();

function isTask(value) {
  return value !== null
    && typeof value === "object"
    && typeof value.id === "string"
    && typeof value.text === "string"
    && value.text.trim().length > 0
    && typeof value.completed === "boolean";
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isTask)) {
      throw new Error("Saved task data has an unexpected format.");
    }

    return parsed;
  } catch (error) {
    storageAvailable = false;
    storageMessage.textContent = error instanceof SyntaxError
      ? "Saved tasks could not be read because the stored data is invalid. Add tasks to start a new list."
      : `Tasks could not be loaded from this browser: ${error.message}`;
    return [];
  }
}

function saveTasks() {
  if (!storageAvailable) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    storageMessage.textContent = "";
  } catch (error) {
    storageAvailable = false;
    storageMessage.textContent = `Changes are not being saved in this browser: ${error.message}`;
  }
}

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createDeleteIcon() {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.7");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M3 6h18M8 6V4h8v2m3 0-.9 14H5.9L5 6m4 4v6m6-6v6");
  icon.append(path);
  return icon;
}

function render() {
  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === "active") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  countElements.all.textContent = tasks.length;
  countElements.active.textContent = activeCount;
  countElements.completed.textContent = completedCount;
  taskCount.textContent = tasks.length === 0
    ? "0 tasks · all clear"
    : `${activeCount} ${activeCount === 1 ? "task" : "tasks"} left · ${tasks.length} total`;

  taskList.replaceChildren();
  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.className = "task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" ${task.completed ? "to do" : "done"}`);
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      render();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);
    deleteButton.append(createDeleteIcon());
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((currentTask) => currentTask.id !== task.id);
      saveTasks();
      render();
    });

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  }

  emptyState.hidden = visibleTasks.length > 0;
  if (tasks.length === 0) {
    emptyState.querySelector(".empty-title").textContent = "A fresh start.";
    emptyState.querySelector(".empty-copy").textContent = "Add a task above and take it from there.";
  } else if (visibleTasks.length === 0) {
    emptyState.querySelector(".empty-title").textContent = "Nothing here just yet.";
    emptyState.querySelector(".empty-copy").textContent = "Try another filter to see your tasks.";
  }

  clearCompletedButton.hidden = completedCount === 0;
  for (const button of filterButtons) {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.unshift({ id: createTaskId(), text, completed: false });
  saveTasks();
  activeFilter = "all";
  taskInput.value = "";
  render();
  taskInput.focus();
});

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    render();
  });
}

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  render();
});

render();
