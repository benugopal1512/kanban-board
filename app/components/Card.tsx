"use client";

import { Task } from "../types";
import { Draggable } from "@hello-pangea/dnd";

type Props = {
  task: Task;
  index: number;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Card({ task, index, tasks, setTasks }: Props) {
  const moveTask = (newStatus: "pending" | "in-progress" | "completed") => {
    setTasks(
      tasks.map((t) =>
        t.id === task.id ? { ...t, status: newStatus } : t
      )
    );
  };

  const deleteTask = () => {
    if (confirm("Delete this task?")) {
      setTasks(tasks.filter((t) => t.id !== task.id));
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="bg-gray-700 p-3 rounded mb-2 shadow"
        >
          <h3 className="text-white">{task.title}</h3>

          <div className="flex gap-2 mt-2">
            {task.status === "pending" && (
              <button onClick={() => moveTask("in-progress")}>➡</button>
            )}

            {task.status === "in-progress" && (
              <button onClick={() => moveTask("completed")}>✔</button>
            )}
          </div>

          <button
            onClick={deleteTask}
            className="text-red-400 mt-2 text-sm"
          >
            Delete
          </button>
        </div>
      )}
    </Draggable>
  );
}