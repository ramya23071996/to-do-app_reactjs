import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, ...props }) {
  if (!tasks.length) return <p className="text-gray-400 mb-2">No tasks yet!</p>;

  return (
    <ul className="space-y-2" aria-label="Task list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} {...props} />
      ))}
    </ul>
  );
}
