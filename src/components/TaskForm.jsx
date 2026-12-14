import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [inputText, setInputText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    onAddTask(trimmed);
    setInputText("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Add a new task..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button className="btn-primary" type="submit">
        Add
      </button>
    </form>
  );
}