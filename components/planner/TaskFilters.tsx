"use client";

import { RotateCcw, Filter } from "lucide-react";
import { PlannerFilter } from "@/types/planner";

interface Props {
  filter: PlannerFilter;
  onChange: (filter: PlannerFilter) => void;
}

export default function TaskFilters({
  filter,
  onChange,
}: Props) {
  function resetFilters() {
    onChange({
      search: "",
      subject: "",
      priority: "",
      status: "",
    });
  }

  const selectStyle =
    "w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none";

  return (
    <div className="rounded-3xl bg-white p-5 shadow-lg">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Filter className="text-blue-600" size={22} />
          <h2 className="text-xl font-bold">
            Planner Filters
          </h2>
        </div>

        <button
          onClick={resetFilters}
          className="flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {/* Subject */}
        <div>
          <label className="mb-2 block text-sm font-semibold">
            📚 Subject
          </label>

          <select
            className={selectStyle}
            value={filter.subject}
            onChange={(e) =>
              onChange({
                ...filter,
                subject: e.target.value,
              })
            }
          >
            <option value="">All Subjects</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Maths">Maths</option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="mb-2 block text-sm font-semibold">
            🔥 Priority
          </label>

          <select
            className={selectStyle}
            value={filter.priority}
            onChange={(e) =>
              onChange({
                ...filter,
                priority: e.target.value,
              })
            }
          >
            <option value="">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-semibold">
            ✅ Status
          </label>

          <select
            className={selectStyle}
            value={filter.status}
            onChange={(e) =>
              onChange({
                ...filter,
                status: e.target.value,
              })
            }
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
