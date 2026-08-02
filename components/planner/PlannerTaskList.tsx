"use client";

import EmptyState from "@/components/common/EmptyState";
import PlannerTaskCard from "./PlannerTaskCard";
import { PlannerTask } from "@/types/planner";

interface Props {

  tasks: PlannerTask[];

  onToggle: (id: string) => void;

  onDelete: (id: string) => void;

  onEdit: (task: PlannerTask) => void;

}

export default function PlannerTaskList({

  tasks,

  onToggle,

  onDelete,

  onEdit,

}: Props) {

  if (tasks.length === 0) {

    return (

      <EmptyState

        title="No Tasks"

        description="Create your first planner task."

      />

    );

  }

  return (

    <div className="space-y-5">

      {tasks.map(task => (

        <PlannerTaskCard

          key={task.id}

          task={task}

          onToggle={onToggle}

          onDelete={onDelete}

          onEdit={onEdit}

        />

      ))}

    </div>

  );

}