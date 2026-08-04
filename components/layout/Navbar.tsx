"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

import GlobalSearch from "@/components/search/GlobalSearch";

export default function Navbar() {
  const router = useRouter();

  const { user, logout } = useAuth();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <header className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg">

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold">
            📚 Study OS
          </h1>

          <p className="mt-2 opacity-90">
            {today}
          </p>

        </div>

        {/* Center */}

        <div className="flex-1 max-w-2xl">

          <GlobalSearch />

        </div>

        {/* Right */}

        <div className="text-right">

          <p className="font-semibold text-lg">
            👋 {user?.name || "Student"}
          </p>

          <p className="text-sm opacity-90">
            {user?.email}
          </p>

          <button
            onClick={handleLogout}
            className="mt-3 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>

        </div>

      </div>

      <div className="flex flex-wrap gap-3 mt-8">

        <Link
          href="/"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Dashboard
        </Link>

        <Link
          href="/planner"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Planner
        </Link>

        <Link
          href="/calendar"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Calendar
        </Link>

        <Link
          href="/history"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          History
        </Link>

        <Link
          href="/analytics"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Analytics
        </Link>

      </div>

    </header>
  );
}