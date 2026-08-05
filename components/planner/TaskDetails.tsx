"use client";

import Modal from "@/components/common/Modal";
import { PlannerTask } from "@/types/planner";

interface Props {
  task: PlannerTask | null;
  onClose: () => void;
}

export default function TaskDetails({ task, onClose }: Props) {
  if (!task) return null;

  return (
    <Modal
      open={true}

      title="Task Details"

      onClose={onClose}
    >
      <div className="space-y-4">
        <p>
          <b>Subject:</b> {task.subject}
        </p>

        <p>
          <b>Chapter:</b> {task.chapter}
        </p>

        <p>
          <b>Topic:</b> {task.topic}
        </p>

        <p>
          <b>Task:</b> {task.task}
        </p>

        <p>
          <b>Priority:</b> {task.priority}
        </p>

        <p>
          <b>Date:</b> {task.date}
        </p>

        <p>
          <b>Estimated:</b> {task.estimatedMinutes} min
        </p>

        <p>
          <b>Notes:</b> {task.notes}
        </p>
      </div>
    </Modal>
  );
}
