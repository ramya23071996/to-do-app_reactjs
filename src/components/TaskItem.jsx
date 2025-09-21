import React, { useState } from "react";

export default function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEdit = () => {
    if (editTask(task.id, editTitle)) setEditing(false);
  };

  // Simple fade animation using transition classes
  return (
   <li
  className="flex items-center justify-between bg-indigo-50 rounded-md px-4 py-3 
             shadow-sm hover:shadow-md transition-shadow cursor-pointer select-none"
  tabIndex={0}
  aria-label={`Task: ${task.title}`}
>
  <div className="flex items-center gap-3 flex-grow">
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => toggleTask(task.id)}
      className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-400"
      aria-label="Mark complete"
    />
    {isEditing ? (
      <input
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        onBlur={handleEdit}
        autoFocus
        className="flex-grow border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        aria-label="Edit task"
      />
    ) : (
      <span
        className={`flex-grow text-lg ${
          task.completed ? "line-through text-gray-400" : "text-indigo-900"
        }`}
        onDoubleClick={() => setEditing(true)}
      >
        {task.title}
      </span>
    )}
  </div>
  <div className="flex gap-3 ml-4">
    <button
      onClick={() => setEditing(!isEditing)}
      className="px-3 py-1 text-indigo-600 font-medium hover:underline"
      aria-label="Edit Task"
    >
      {isEditing ? "Save" : "Edit"}
    </button>
    <button
      onClick={() => deleteTask(task.id)}
      className="px-3 py-1 text-red-600 font-medium hover:underline"
      aria-label="Delete Task"
    >
      Delete
    </button>
  </div>
</li>

  );
}
