"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { Revision } from "@/types/revision";

interface Props {

  onSave: (
    revision: Revision
  ) => void;

}

export default function RevisionEditor({

  onSave,

}: Props) {

  const [

    subject,

    setSubject,

  ] =
    useState<Revision["subject"]>("Physics");

  const [

    chapter,

    setChapter,

  ] =
    useState("");

  const [

    topic,

    setTopic,

  ] =
    useState("");

  const [

    difficulty,

    setDifficulty,

  ] =
    useState<Revision["difficulty"]>("Medium");

  const [

    nextRevision,

    setNextRevision,

  ] =
    useState("");

  const [

    notes,

    setNotes,

  ] =
    useState("");

  function save() {

    if (!topic.trim())
      return;

    const now =
      new Date().toISOString();

    onSave({

      id:
        crypto.randomUUID(),

      subject,

      chapter,

      topic,

      revisionNumber: 1,

      difficulty,

      status: "Pending",

      completed: false,

      notes,

      nextRevision,

      createdAt: now,

      updatedAt: now,

    });

    setChapter("");
    setTopic("");
    setNotes("");
    setNextRevision("");

  }

  return (

    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-5">

      <h2 className="text-2xl font-bold">

        Add Revision

      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <select

          className="border rounded-xl p-3"

          value={subject}

          onChange={(e)=>

            setSubject(

              e.target.value as Revision["subject"]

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

        <select

          className="border rounded-xl p-3"

          value={difficulty}

          onChange={(e)=>

            setDifficulty(

              e.target.value as Revision["difficulty"]

            )

          }

        >

          <option>Easy</option>

          <option>Medium</option>

          <option>Hard</option>

        </select>

        <Input

          type="date"

          label="Next Revision"

          value={nextRevision}

          onChange={(e)=>

            setNextRevision(e.target.value)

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

      <Button onClick={save}>

        Add Revision

      </Button>

    </div>

  );

}