import React, { useState } from "react";
import useTasks from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

export default function App() {
  const {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    error,
    setError,
  } = useTasks();

  const [filter, setFilter] = useState("All");

  const filteredTasks = tasks.filter(task =>
    filter === "All"
      ? true
      : filter === "Active" ? !task.completed : task.completed
  );

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow parent-container">
      <h1 className="text-2xl font-bold mb-5 text-center">Task Manager</h1>
      <TaskForm onAdd={addTask} error={error} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}
