"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import GlobalSearch from "@/components/search/GlobalSearch";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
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
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between lg:p-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 hover:bg-white/20 lg:hidden"
          >
            <span className="text-2xl">☰</span>
          </button>

          <div>
            <h1 className="text-2xl font-bold lg:text-3xl">
              📚 Study OS
            </h1>

            <p className="mt-1 text-sm opacity-90 lg:text-base">
              {today}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="w-full lg:max-w-2xl">
          <GlobalSearch />
        </div>

        {/* User */}
        <div className="flex items-center justify-between gap-4 lg:block lg:text-right">
          <div>
            <p className="font-semibold">
              👋 {user?.name || "Student"}
            </p>

            <p className="text-sm opacity-90 break-all">
              {user?.email}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-4 py-2 transition hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 overflow-x-auto border-t border-white/20 px-4 py-3">
        <Link
          href="/"
          className="whitespace-nowrap rounded-lg bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
        >
          Dashboard
        </Link>

        <Link
          href="/planner"
          className="whitespace-nowrap rounded-lg bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
        >
          Planner
        </Link>

        <Link
          href="/calendar"
          className="whitespace-nowrap rounded-lg bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
        >
          Calendar
        </Link>

        <Link
          href="/history"
          className="whitespace-nowrap rounded-lg bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
        >
          History
        </Link>

        <Link
          href="/analytics"
          className="whitespace-nowrap rounded-lg bg-white px-4 py-2 text-blue-600 transition hover:bg-blue-50"
        >
          Analytics
        </Link>
      </div>
    </header>
  );
}
