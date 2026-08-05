"use client";

import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { PlannerTask } from "@/types/planner";

interface Props {
  onSave: (task: PlannerTask) => void;

  editingTask?: PlannerTask | null;

  onCancelEdit?: () => void;
}

export default function TaskEditor({
  onSave,
  editingTask,
  onCancelEdit,
}: Props) {
  const [subject, setSubject] = useState<PlannerTask["subject"]>("Physics");

  const [chapter, setChapter] = useState("");

  const [topic, setTopic] = useState("");

  const [task, setTask] = useState("");

  const [priority, setPriority] = useState<PlannerTask["priority"]>("Medium");

  const [date, setDate] = useState("");

  const [minutes, setMinutes] = useState(60);

  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!editingTask) return;

    setSubject(editingTask.subject);
    setChapter(editingTask.chapter);
    setTopic(editingTask.topic);
    setTask(editingTask.task);
    setPriority(editingTask.priority);
    setDate(editingTask.date);
    setMinutes(editingTask.estimatedMinutes);
    setNotes(editingTask.notes);
  }, [editingTask]);

  function clearForm() {
    setSubject("Physics");
    setChapter("");
    setTopic("");
    setTask("");
    setPriority("Medium");
    setDate("");
    setMinutes(60);
    setNotes("");
  }

  function saveTask() {
    if (!task.trim()) return;

    const now = new Date().toISOString();

    onSave({
      id: editingTask?.id ?? crypto.randomUUID(),

      subject,

      chapter,

      topic,

      task,

      priority,

      date,

      estimatedMinutes: minutes,

      completed: editingTask?.completed ?? false,

      status: editingTask?.status ?? "Pending",

      notes,

      createdAt: editingTask?.createdAt ?? now,

      updatedAt: now,
    });

    clearForm();

    onCancelEdit?.();
  }

  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-5">
      <h2 className="text-2xl font-bold">
        {editingTask ? "Edit Planner Task" : "Add Planner Task"}
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <select
          className="border rounded-xl p-3"
          value={subject}
          onChange={(e) => setSubject(e.target.value as PlannerTask["subject"])}
        >
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Maths</option>
        </select>

        <Input
          label="Chapter"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
        />

        <Input
          label="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <Input
          label="Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          className="border rounded-xl p-3"
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as PlannerTask["priority"])
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <Input
          type="date"
          label="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Input
          type="number"
          label="Estimated Minutes"
          value={minutes}
          onChange={(e) => setMinutes(Number(e.target.value))}
        />
      </div>

      <textarea
        rows={4}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full border rounded-xl p-4"
        placeholder="Notes"
      />

      <div className="flex gap-3">
        <Button onClick={saveTask}>
          {editingTask ? "Update Task" : "Add Task"}
        </Button>

        {editingTask && (
          <Button
            variant="secondary"
            onClick={() => {
              clearForm();
              onCancelEdit?.();
            }}
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
