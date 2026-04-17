"use client";

import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Task } from "../types";

type Props = {
  status: "pending" | "in-progress" | "completed";
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function AddCard({ status, tasks, setTasks }: Props) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title) return;

    const newTask: Task = {
      id: uuidv4(),
      title,
      description: "",
      status,
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
  };

  return (
    <div className="mb-2">
      <input
        className="border p-1 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={handleAdd} className="bg-blue-500 text-white p-1 mt-1 w-full">
        Add
      </button>
    </div>
  );
}