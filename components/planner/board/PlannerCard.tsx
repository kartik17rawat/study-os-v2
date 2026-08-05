"use client";

import { Draggable } from "@hello-pangea/dnd";
import { PlannerTask } from "@/types/planner";

interface Props {
  task: PlannerTask;
  index: number;
}

export default function PlannerCard({ task, index }: Props) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            bg-white
            rounded-xl
            shadow
            border
            p-4
            mb-3
            transition
            ${snapshot.isDragging ? "shadow-2xl rotate-2" : ""}
          `}
        >
          <h3 className="font-bold">{task.task}</h3>

          <p className="text-sm text-gray-500 mt-1">{task.subject}</p>

          <p className="text-xs text-gray-400 mt-2">{task.chapter}</p>

          <div className="mt-4 flex justify-between">
            <span
              className={`
                px-2 py-1 rounded-full text-xs text-white

                ${
                  task.priority === "High"
                    ? "bg-red-500"
                    : task.priority === "Medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                }
              `}
            >
              {task.priority}
            </span>

            <span className="text-xs text-gray-500">{task.date}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
}
