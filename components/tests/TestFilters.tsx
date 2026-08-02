"use client";

import { TestFilter } from "@/types/tests";

interface Props {
  filter: TestFilter;
  onChange: (filter: TestFilter) => void;
}

export default function TestFilters({
  filter,
  onChange,
}: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <select
        className="border rounded-xl p-3"
        value={filter.subject}
        onChange={(e) =>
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
        value={filter.type}
        onChange={(e) =>
          onChange({
            ...filter,
            type: e.target.value,
          })
        }
      >
        <option value="">All Types</option>
        <option>Chapter Test</option>
        <option>Part Test</option>
        <option>Mock Test</option>
        <option>Full Test</option>
      </select>
    </div>
  );
}