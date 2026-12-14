# React Task Tracker

A beginner-friendly task management web application built from scratch to learn modern React fundamentals, clean component architecture, and Git workflows.

## What I'm Practicing in This Project
- **React Core Concepts:** Component composition, passing props down, lifting state up, and handling events.
- **State & Derived Data:** Managing array state immutably with `useState` and computing filtered views without redundant state.
- **Project Architecture:** Separating concerns into modular UI components (`src/components/`), pure JavaScript helper functions (`src/utils/`), and dedicated stylesheets.
- **Version Control:** Feature-branch workflows (`main` vs. `refactor/*`) and atomic commits with Git and GitHub.

## Features
- Add new tasks with controlled form inputs
- Toggle task completion status
- Delete tasks
- Filter tasks by **All**, **Active**, and **Completed** views with a live remaining task counter

## Tech Stack
- **React** (bootstrapped with **Vite**)
- **JavaScript (ES6+)**
- **CSS3**

## Project Structure
```text
src/
├── components/
│   ├── FilterBar.jsx      # View filters and remaining task counter
│   ├── TaskForm.jsx       # Controlled input for adding tasks
│   └── TaskItem.jsx       # Individual task row
├── utils/
│   └── taskFilters.js     # Pure filtering and counting helpers
├── App.css                # Application styling
├── App.jsx                # Top-level state and layout coordinator
└── main.jsx               # Entry point