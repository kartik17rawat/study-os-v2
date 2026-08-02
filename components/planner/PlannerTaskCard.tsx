"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { PlannerTask } from "@/types/planner";

interface Props {

  task: PlannerTask;

  onToggle: (id: string) => void;

  onDelete: (id: string) => void;

  onEdit: (task: PlannerTask) => void;

}

export default function PlannerTaskCard({

  task,

  onToggle,

  onDelete,

  onEdit,

}: Props) {

  return (

    <Card>

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold">

            {task.task}

          </h2>

          <p className="text-gray-500">

            {task.subject}

          </p>

          <p className="text-gray-500">

            {task.chapter}

          </p>

        </div>

        <span>

          {task.priority}

        </span>

      </div>

      <div className="flex gap-3 mt-6">

        <Button
          variant="success"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Undo" : "Done"}
        </Button>

        <Button
          variant="secondary"
          onClick={() => onEdit(task)}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </Button>

      </div>

    </Card>

  );

}