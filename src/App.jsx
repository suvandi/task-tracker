import { useState } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import FilterBar from "./components/FilterBar";
import { filterTasks, getRemainingCount } from "./utils/taskFilters";

const INITIAL_TASKS = [
  { id: 1, text: "Learn React components & props", completed: true },
  { id: 2, text: "Organize project architecture", completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [filter, setFilter] = useState("all");

  function handleAddTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const visibleTasks = filterTasks(tasks, filter);
  const remainingCount = getRemainingCount(tasks);

  return (
    <main className="app-container">
      <h1 className="app-title">My React Task Tracker</h1>

      <TaskForm onAddTask={handleAddTask} />

      <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        remainingCount={remainingCount}
      />

      {visibleTasks.length === 0 ? (
        <p className="empty-message">No tasks to show here.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </main>
  );
}