"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}

const links = [
  { name: "Dashboard", href: "/", icon: "🏠" },
  { name: "Planner", href: "/planner", icon: "📝" },
  { name: "Calendar", href: "/calendar", icon: "📅" },
  { name: "Chapters", href: "/chapters", icon: "📚" },
  { name: "Revision", href: "/revision", icon: "🔁" },
  { name: "Tests", href: "/tests", icon: "📊" },
  { name: "Analytics", href: "/analytics", icon: "📈" },
  { name: "History", href: "/history", icon: "🕒" },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-64
          bg-slate-900 text-white
          shadow-2xl
          transform transition-transform duration-300

          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 p-5">
          <h1 className="text-2xl font-bold">📚 Study OS</h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-3xl lg:hidden"
          >
            ×
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 p-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className={`
                flex items-center gap-3
                rounded-xl
                px-4
                py-3
                transition

                ${pathname === link.href ? "bg-blue-600" : "hover:bg-slate-800"}
              `}
            >
              <span className="text-xl">{link.icon}</span>

              <span>{link.name}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
