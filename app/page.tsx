"use client";

import { Task } from "@/app/types";
import { useState, useEffect } from "react";
import Board from "@/app/components/Board";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");

  // Load from localStorage
  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (data) setTasks(JSON.parse(data));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4">Kanban Board</h1>

      {/* Search */}
      <input
        className="border p-2 mb-4 w-full text-black rounded"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Board */}
      <Board tasks={filteredTasks} setTasks={setTasks} />
    </div>
  );
}