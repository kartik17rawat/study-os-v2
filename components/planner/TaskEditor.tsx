"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { PlannerTask } from "@/types/planner";

interface Props {
  onSave: (task: PlannerTask) => void;
}

export default function TaskEditor({
  onSave,
}: Props) {

  const [subject, setSubject] =
    useState<PlannerTask["subject"]>("Physics");

  const [chapter, setChapter] =
    useState("");

  const [topic, setTopic] =
    useState("");

  const [task, setTask] =
    useState("");

  const [priority, setPriority] =
    useState<PlannerTask["priority"]>("Medium");

  const [date, setDate] =
    useState("");

  const [minutes, setMinutes] =
    useState(60);

  const [notes, setNotes] =
    useState("");

  function saveTask() {

    if (!task.trim()) return;

    const now =
      new Date().toISOString();

    onSave({

      id: crypto.randomUUID(),

      subject,

      chapter,

      topic,

      task,

      priority,

      date,

      estimatedMinutes: minutes,

      completed: false,

      status: "Pending",

      notes,

      createdAt: now,

      updatedAt: now,

    });

    setChapter("");
    setTopic("");
    setTask("");
    setNotes("");
    setDate("");

  }

  return (

    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-5">

      <h2 className="text-2xl font-bold">

        Add Planner Task

      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <select
          className="border rounded-xl p-3"
          value={subject}
          onChange={(e)=>
            setSubject(
              e.target.value as PlannerTask["subject"]
            )
          }
        >
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Maths</option>
        </select>

        <Input
          label="Chapter"
          value={chapter}
          onChange={(e)=>
            setChapter(e.target.value)
          }
        />

        <Input
          label="Topic"
          value={topic}
          onChange={(e)=>
            setTopic(e.target.value)
          }
        />

        <Input
          label="Task"
          value={task}
          onChange={(e)=>
            setTask(e.target.value)
          }
        />

        <select
          className="border rounded-xl p-3"
          value={priority}
          onChange={(e)=>
            setPriority(
              e.target.value as PlannerTask["priority"]
            )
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
          onChange={(e)=>
            setDate(e.target.value)
          }
        />

        <Input
          type="number"
          label="Estimated Minutes"
          value={minutes}
          onChange={(e)=>
            setMinutes(Number(e.target.value))
          }
        />

      </div>

      <textarea

        rows={4}

        value={notes}

        onChange={(e)=>
          setNotes(e.target.value)
        }

        className="w-full border rounded-xl p-4"

        placeholder="Notes"

      />

      <Button onClick={saveTask}>

        Add Task

      </Button>

    </div>

  );

}