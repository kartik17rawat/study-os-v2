"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";

import PlannerColumn from "./PlannerColumn";
import { PlannerTask } from "@/types/planner";

interface Props {
  tasks: PlannerTask[];
  onToggle: (task: PlannerTask) => void;
  onDelete: (id: string) => void;
  onEdit: (task: PlannerTask) => void;
}

export default function PlannerBoard({ tasks, onToggle }: Props) {
  const pending = tasks.filter((task) => task.status === "Pending");

  const completed = tasks.filter((task) => task.status === "Completed");

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;

    const from = result.source.droppableId;
    const to = result.destination.droppableId;

    if (from === to) return;

    const sourceTasks = from === "Pending" ? pending : completed;

    const movedTask = sourceTasks[result.source.index];

    if (!movedTask) return;

    onToggle(movedTask);
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <PlannerColumn title="⏳ Pending" status="Pending" tasks={pending} />

        <PlannerColumn
          title="✅ Completed"
          status="Completed"
          tasks={completed}
        />
      </div>
    </DragDropContext>
  );
}
