import React from "react";

const FILTERS = ["All", "Active", "Completed"];

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-3 mb-4" role="group" aria-label="Filters">
      {FILTERS.map(name => (
        <button
  className={`px-4 py-2 rounded-md font-semibold ${
    filter === name ? "bg-indigo-600 text-white shadow-md" : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
  } transition`}
  aria-pressed={filter === name}
>
  {name}
</button>

      ))}
    </div>
  );
}
