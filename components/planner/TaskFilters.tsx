"use client";

import { PlannerFilter } from "@/types/planner";

interface Props {
  filter: PlannerFilter;
  onChange: (filter: PlannerFilter) => void;
}

export default function TaskFilters({
  filter,
  onChange,
}: Props) {

  return (

    <div className="grid md:grid-cols-3 gap-4">

      <select
        value={filter.subject}
        onChange={(e)=>
          onChange({
            ...filter,
            subject: e.target.value,
          })
        }
        className="border rounded-xl p-3"
      >
        <option value="">All Subjects</option>
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Maths</option>
      </select>

      <select
        value={filter.priority}
        onChange={(e)=>
          onChange({
            ...filter,
            priority: e.target.value,
          })
        }
        className="border rounded-xl p-3"
      >
        <option value="">All Priority</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        value={filter.status}
        onChange={(e)=>
          onChange({
            ...filter,
            status: e.target.value,
          })
        }
        className="border rounded-xl p-3"
      >
        <option value="">All Status</option>
        <option>Pending</option>
        <option>Completed</option>
      </select>

    </div>

  );

}