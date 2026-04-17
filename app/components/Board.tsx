"use client";

import { Task } from "../types";
import Column from "./Column";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function Board({ tasks, setTasks }: Props) {

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const newStatus = result.destination.droppableId as Task["status"];

    setTasks(tasks.map(task =>
      task.id === result.draggableId
        ? { ...task, status: newStatus }
        : task
    ));
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-3 gap-4">
        <Column title="Pending" status="pending" tasks={tasks} setTasks={setTasks} />
        <Column title="In Progress" status="in-progress" tasks={tasks} setTasks={setTasks} />
        <Column title="Completed" status="completed" tasks={tasks} setTasks={setTasks} />
      </div>
    </DragDropContext>
  );
}