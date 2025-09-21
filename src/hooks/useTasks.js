import { useState, useEffect } from "react";
import { loadTasks, saveTasks } from "../utils/localStorage";

export default function useTasks() {
  const [tasks, setTasks] = useState(loadTasks());
  const [error, setError] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (title) => {
    if (!title.trim()) {
      setError("Task cannot be empty!");
      return false;
    }
    setTasks([
      ...tasks,
      { id: Date.now(), title: title.trim(), completed: false }
    ]);
    setError("");
    return true;
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const toggleTask = (id) =>
    setTasks(tasks.map(
      t => t.id === id ? { ...t, completed: !t.completed } : t
    ));

  const editTask = (id, newTitle) => {
    if (!newTitle.trim()) {
      setError("Task cannot be empty!");
      return false;
    }
    setTasks(tasks.map(
      t => t.id === id ? { ...t, title: newTitle.trim() } : t
    ));
    setError("");
    return true;
  };

  return {
    tasks, addTask, deleteTask, toggleTask, editTask, error, setError,
  };
}
