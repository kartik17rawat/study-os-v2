"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { Chapter } from "@/types/chapters";

interface Props {
  onSave: (chapter: Chapter) => void;
}

export default function ChapterEditor({
  onSave,
}: Props) {

  const [subject, setSubject] =
    useState<Chapter["subject"]>("Physics");

  const [name, setName] =
    useState("");

  const [totalTopics, setTotalTopics] =
    useState(1);

  const [completedTopics, setCompletedTopics] =
    useState(0);

  const [notes, setNotes] =
    useState("");

  function save() {

    if (!name.trim()) return;

    const now =
      new Date().toISOString();

    const mastery =
      totalTopics === 0
        ? 0
        : Math.round(
            (completedTopics / totalTopics) * 100
          );

    let status: Chapter["status"] =
      "Not Started";

    if (completedTopics > 0)
      status = "In Progress";

    if (completedTopics >= totalTopics)
      status = "Completed";

    onSave({

      id: crypto.randomUUID(),

      subject,

      name,

      totalTopics,

      completedTopics,

      status,

      mastery,

      notes,

      createdAt: now,

      updatedAt: now,

    });

    setName("");
    setCompletedTopics(0);
    setNotes("");

  }

  return (

    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-5">

      <h2 className="text-2xl font-bold">

        Add Chapter

      </h2>

      <select

        className="border rounded-xl p-3 w-full"

        value={subject}

        onChange={(e)=>

          setSubject(

            e.target.value as Chapter["subject"]

          )

        }

      >

        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>

      </select>

      <Input

        label="Chapter Name"

        value={name}

        onChange={(e)=>

          setName(e.target.value)

        }

      />

      <Input

        type="number"

        label="Total Topics"

        value={totalTopics}

        onChange={(e)=>

          setTotalTopics(Number(e.target.value))

        }

      />

      <Input

        type="number"

        label="Completed Topics"

        value={completedTopics}

        onChange={(e)=>

          setCompletedTopics(Number(e.target.value))

        }

      />

      <textarea

        rows={4}

        value={notes}

        onChange={(e)=>

          setNotes(e.target.value)

        }

        className="w-full border rounded-xl p-4"

        placeholder="Notes"

      />

      <Button onClick={save}>

        Save Chapter

      </Button>

    </div>

  );

}