import React, { useState } from "react";

export default function TaskForm({ onAdd, error }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd(input)) setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4" aria-label="Add task">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Add a task"
        className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring"
        aria-label="Task title"
        autoFocus
      />
      <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800"
        aria-label="Add Task"
      >
        Add
      </button>
      {error && <span className="text-red-500 ml-2">{error}</span>}
    </form>
  );
}
