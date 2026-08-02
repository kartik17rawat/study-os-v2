"use client";

import { ChapterFilter } from "@/types/chapters";

interface Props {
  filter: ChapterFilter;
  onChange: (filter: ChapterFilter) => void;
}

export default function ChapterFilters({
  filter,
  onChange,
}: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      <select
        className="border rounded-xl p-3"
        value={filter.subject}
        onChange={(e)=>
          onChange({
            ...filter,
            subject: e.target.value,
          })
        }
      >
        <option value="">All Subjects</option>
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <select
        className="border rounded-xl p-3"
        value={filter.status}
        onChange={(e)=>
          onChange({
            ...filter,
            status: e.target.value,
          })
        }
      >
        <option value="">All Status</option>
        <option>Not Started</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

    </div>
  );
}