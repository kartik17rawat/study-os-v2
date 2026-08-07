"use client";

import { Draggable } from "@hello-pangea/dnd";
import { CalendarDays, BookOpen, Flag } from "lucide-react";

import { PlannerTask } from "@/types/planner";

interface Props {
  task: PlannerTask;
  index: number;
}

export default function PlannerCard({ task, index }: Props) {
  const priorityColor =
    task.priority === "High"
      ? "bg-red-500"
      : task.priority === "Medium"
        ? "bg-yellow-500"
        : "bg-green-500";

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            mb-4
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-5
            shadow-md
            transition-all
            duration-300

            ${
              snapshot.isDragging
                ? "rotate-2 scale-105 shadow-2xl"
                : "hover:shadow-lg"
            }
          `}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="flex-1 break-words text-lg font-bold text-gray-900">
              {task.task}
            </h3>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${priorityColor}`}
            >
              {task.priority}
            </span>
          </div>

          {/* Subject */}
          <div className="mt-4 flex items-center gap-2 text-gray-600">
            <BookOpen size={16} />
            <span className="text-sm">{task.subject}</span>
          </div>

          {/* Chapter */}
          <p className="mt-2 text-sm text-gray-500">{task.chapter}</p>

          {/* Footer */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={16} />
              {task.date}
            </div>

            <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm">
              <Flag size={14} />
              {task.status}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
