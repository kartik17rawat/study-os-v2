"use client";

export default function PlannerSidebar() {

  const items = [

    "Today's Tasks",

    "Upcoming",

    "Completed",

    "High Priority",

    "Calendar",

  ];

  return (

    <div className="bg-white rounded-2xl border shadow-sm p-5">

      <h2 className="font-bold text-xl mb-5">

        Planner Menu

      </h2>

      <div className="space-y-3">

        {items.map(item => (

          <button

            key={item}

            className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-100"

          >

            {item}

          </button>

        ))}

      </div>

    </div>

  );

}