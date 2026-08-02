"use client";

import { HistoryFilter } from "@/types/history";

interface Props {
  filter: HistoryFilter;
  onChange: (
    filter: HistoryFilter
  ) => void;
}

export default function HistoryFilters({
  filter,
  onChange,
}: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-4">

      <select
        className="border rounded-xl p-3"
        value={filter.type}
        onChange={(e)=>
          onChange({
            ...filter,
            type:e.target.value,
          })
        }
      >
        <option value="">All Types</option>
        <option>Planner</option>
        <option>Revision</option>
        <option>Test</option>
        <option>Chapter</option>
      </select>

      <select
        className="border rounded-xl p-3"
        value={filter.subject}
        onChange={(e)=>
          onChange({
            ...filter,
            subject:e.target.value,
          })
        }
      >
        <option value="">All Subjects</option>
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Mathematics</option>
        <option>General</option>
      </select>

    </div>
  );
}