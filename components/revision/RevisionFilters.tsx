"use client";

import { RevisionFilter } from "@/types/revision";

interface Props {
  filter: RevisionFilter;
  onChange: (filter: RevisionFilter) => void;
}

export default function RevisionFilters({ filter, onChange }: Props) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <input
        className="border rounded-xl p-3"
        placeholder="Search Topic..."
        value={filter.search}
        onChange={(e) =>
          onChange({
            ...filter,
            search: e.target.value,
          })
        }
      />

      <select
        className="border rounded-xl p-3"
        value={filter.subject}
        onChange={(e) =>
          onChange({
            ...filter,
            subject: e.target.value as RevisionFilter["subject"],
          })
        }
      >
        <option value="">All Subjects</option>
        <option value="Physics">Physics</option>
        <option value="Chemistry">Chemistry</option>
        <option value="Maths">Maths</option>
      </select>

      <select
        className="border rounded-xl p-3"
        value={filter.difficulty}
        onChange={(e) =>
          onChange({
            ...filter,
            difficulty: e.target.value as RevisionFilter["difficulty"],
          })
        }
      >
        <option value="">All Difficulty</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </div>
  );
}
