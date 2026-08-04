"use client";

import { useState } from "react";
import { RevisionPayload } from "@/types/revision";

interface AddRevisionProps {
  onAdd: (
    revision: RevisionPayload
  ) => Promise<void>;
}

export default function AddRevision({
  onAdd,
}: AddRevisionProps) {
  const today = new Date()
    .toISOString()
    .split("T")[0];

  const [title, setTitle] =
    useState("");

  const [subject, setSubject] =
    useState<
      "Physics" |
      "Chemistry" |
      "Maths"
    >("Physics");

  const [chapter, setChapter] =
    useState("");

  const [stage, setStage] =
    useState<
      | "Revision 1"
      | "Revision 2"
      | "Revision 3"
      | "Revision 4"
      | "Final Revision"
    >("Revision 1");

  const [
    revisionDate,
    setRevisionDate,
  ] = useState(today);

  const [duration, setDuration] =
    useState(60);

  const [notes, setNotes] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit() {
    if (!title.trim()) {
      alert("Please enter revision title");
      return;
    }

    try {
      setLoading(true);

      await onAdd({
        title,
        subject,
        chapter,
        stage,
        revisionDate,
        duration,
        status: "Pending",
        notes,
      });

      setTitle("");
      setSubject("Physics");
      setChapter("");
      setStage("Revision 1");
      setRevisionDate(today);
      setDuration(60);
      setNotes("");

      alert(
        "Revision Added Successfully"
      );
    } catch (error) {
      console.error(error);
      alert(
        "Failed to add revision"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        📖 Add Revision
      </h2>

      <input
        className="border rounded-lg p-3 w-full"
        placeholder="Revision Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <select
        className="border rounded-lg p-3 w-full"
        value={subject}
        onChange={(e) =>
          setSubject(
            e.target.value as
              | "Physics"
              | "Chemistry"
              | "Maths"
          )
        }
      >
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <input
        className="border rounded-lg p-3 w-full"
        placeholder="Chapter"
        value={chapter}
        onChange={(e) =>
          setChapter(e.target.value)
        }
      />

      <select
        className="border rounded-lg p-3 w-full"
        value={stage}
        onChange={(e) =>
          setStage(
            e.target.value as
              | "Revision 1"
              | "Revision 2"
              | "Revision 3"
              | "Revision 4"
              | "Final Revision"
          )
        }
      >
        <option>Revision 1</option>
        <option>Revision 2</option>
        <option>Revision 3</option>
        <option>Revision 4</option>
        <option>Final Revision</option>
      </select>

      <input
        type="date"
        className="border rounded-lg p-3 w-full"
        value={revisionDate}
        onChange={(e) =>
          setRevisionDate(
            e.target.value
          )
        }
      />

      <input
        type="number"
        className="border rounded-lg p-3 w-full"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) =>
          setDuration(
            Number(
              e.target.value
            )
          )
        }
      />

      <textarea
        rows={4}
        className="border rounded-lg p-3 w-full"
        placeholder="Notes"
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg p-3 w-full"
      >
        {loading
          ? "Saving..."
          : "Add Revision"}
      </button>

    </div>
  );
}