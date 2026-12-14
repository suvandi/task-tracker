import { useState } from "react";

// 1. Child Component: Receives data and functions from parent via "props"
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        marginBottom: "8px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        textDecoration: task.completed ? "line-through" : "none",
        opacity: task.completed ? 0.6 : 1,
      }}
    >
      <span
        onClick={() => onToggle(task.id)}
        style={{ cursor: "pointer", flex: 1 }}
      >
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        style={{ marginLeft: "10px", cursor: "pointer" }}
      >
        Delete
      </button>
    </li>
  );
}

// 2. Parent Component: Holds the state and logic
export default function App() {
  // State for the list of tasks
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React components & props", completed: true },
    { id: 2, text: "Practice useState with arrays", completed: false },
  ]);

  // State for the text input box (Controlled Input)
  const [inputText, setInputText] = useState("");

  // Add a new task
  function handleAddTask(e) {
    e.preventDefault(); // Prevents page reload on form submit
    if (!inputText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
    };

    // Never mutate state directly (no tasks.push!). Create a new array instead:
    setTasks([...tasks, newTask]);
    setInputText(""); // Clear the input box
  }

  // Toggle completed status
  function handleToggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // Remove a task
  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>My React Task Tracker</h2>

      {/* Form to add tasks */}
      <form onSubmit={handleAddTask} style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Add
        </button>
      </form>

      {/* Render the list using .map() */}
      {tasks.length === 0 ? (
        <p style={{ color: "#666" }}>No tasks yet. Add one above!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id} // Unique key required by React when rendering lists
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}