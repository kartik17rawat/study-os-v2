"use client";

import { useMemo } from "react";

export default function DashboardHeader() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 21) return "Good Evening";

    return "Good Night";
  }, []);

  const today = useMemo(() => {
    return new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold">{greeting}, Kartik 👋</h1>

          <p className="mt-2 text-blue-100 text-lg">{today}</p>

          <p className="mt-4 text-blue-50">
            Stay consistent today. Every study session brings you one step
            closer to IIT.
          </p>
        </div>

        <div className="flex gap-5">
          <div className="bg-white/15 backdrop-blur rounded-2xl px-6 py-5 text-center min-w-[130px]">
            <div className="text-3xl">🔥</div>

            <div className="mt-2 text-2xl font-bold">18</div>

            <div className="text-sm text-blue-100">Day Streak</div>
          </div>

          <div className="bg-white/15 backdrop-blur rounded-2xl px-6 py-5 text-center min-w-[130px]">
            <div className="text-3xl">🎯</div>

            <div className="mt-2 text-2xl font-bold">75%</div>

            <div className="text-sm text-blue-100">Goal</div>
          </div>
        </div>
      </div>
    </div>
  );
}
