"use client";

import { Task } from "../types";
import Card from "./Card";
import AddCard from "./AddCard";
import { Droppable } from "@hello-pangea/dnd";

type Props = {
  title: string;
  status: "pending" | "in-progress" | "completed";
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Column({ title, status, tasks, setTasks }: Props) {
  const filteredTasks = tasks.filter((task) => task.status === status);

  return (
    <Droppable droppableId={status}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="bg-gray-800 p-4 rounded shadow text-white min-h-[300px]"
        >
          <h2 className="text-lg font-bold mb-3">{title}</h2>

          <AddCard status={status} tasks={tasks} setTasks={setTasks} />

          {filteredTasks.map((task, index) => (
            <Card
              key={task.id}
              task={task}
              index={index}
              tasks={tasks}
              setTasks={setTasks}
            />
          ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}