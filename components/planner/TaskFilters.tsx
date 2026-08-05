"use client";

import { RotateCcw, Filter } from "lucide-react";
import { PlannerFilter } from "@/types/planner";

interface Props {
  filter: PlannerFilter;
  onChange: (filter: PlannerFilter) => void;
}

export default function TaskFilters({ filter, onChange }: Props) {
  function resetFilters() {
    onChange({
      search: "",
      subject: "",
      priority: "",
      status: "",
    });
  }

  const selectStyle =
    "w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none";

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="text-blue-600" size={22} />

          <h2 className="text-xl font-bold">Planner Filters</h2>
        </div>

        <button
          onClick={resetFilters}
          className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* Subject */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-600">
            📚 Subject
          </label>

          <select
            value={filter.subject}
            onChange={(e) =>
              onChange({
                ...filter,
                subject: e.target.value,
              })
            }
            className={selectStyle}
          >
            <option value="">All Subjects</option>
            <option value="Physics">⚛️ Physics</option>
            <option value="Chemistry">🧪 Chemistry</option>
            <option value="Maths">📐 Maths</option>
          </select>
        </div>

        {/* Priority */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-600">
            🔥 Priority
          </label>

          <select
            value={filter.priority}
            onChange={(e) =>
              onChange({
                ...filter,
                priority: e.target.value,
              })
            }
            className={selectStyle}
          >
            <option value="">All Priorities</option>
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        {/* Status */}

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-600">
            ✅ Status
          </label>

          <select
            value={filter.status}
            onChange={(e) =>
              onChange({
                ...filter,
                status: e.target.value,
              })
            }
            className={selectStyle}
          >
            <option value="">All Status</option>
            <option value="Pending">⏳ Pending</option>
            <option value="Completed">✅ Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
