"use client";

import { Droppable } from "@hello-pangea/dnd";
import PlannerCard from "././PlannerCard";
import { PlannerTask } from "@/types/planner";

interface Props {
  title: string;
  status: "Pending" | "Completed";
  tasks: PlannerTask[];
}

export default function PlannerColumn({ title, status, tasks }: Props) {
  return (
    <div className="bg-gray-100 rounded-2xl p-4 min-h-[500px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">{title}</h2>

        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              min-h-[420px]
              rounded-xl
              transition-all
              ${snapshot.isDraggingOver ? "bg-blue-100" : ""}
            `}
          >
            {tasks.map((task, index) => (
              <PlannerCard key={task.id} task={task} index={index} />
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
