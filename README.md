# Daymark task tracker

A lightweight task tracker built with plain HTML, CSS, and JavaScript. No build step, framework, or dependency installation is needed.

## Run the app

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

For local development, you can also serve the project directory:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Features

- Add tasks, mark them done, and delete individual tasks.
- Filter the list by all, to do, or done; each filter shows its task count.
- See how many tasks are left and clear all completed tasks at once.
- Automatically save and restore tasks with browser `localStorage`.
- Responsive layout, keyboard-friendly controls, and screen-reader labels.
- No account, server, or external runtime dependencies.

Tasks are stored in the browser on the device where you use the app. Clearing browser site data removes them. If browser storage is unavailable, the app displays a message and remains usable for the current page session.

## Get help with GitHub Copilot

Open this folder in VS Code and use GitHub Copilot Chat to ask questions about the app or request changes. For example:

- “Explain how task filters and counts are updated in `app.js`.”
- “Add a confirmation before deleting a task, and keep the keyboard accessible.”
- “Help me write a test plan for task persistence and filtering.”

Copilot can help explain and modify the code; review suggestions and test changes in your browser.


## Built with GitHub Copilot

GitHub Copilot in a GitHub Codespace helped generate this application from a prompt asking for a simple task tracker with add, complete, delete, filter, remaining-count, and localStorage features. Copilot created `index.html`, `styles.css`, and `app.js`, updated this README, and verified the JavaScript syntax and task-storage behavior.
