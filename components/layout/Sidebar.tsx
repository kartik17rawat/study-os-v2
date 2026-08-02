"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "Dashboard",
    href: "/",
    icon: "🏠",
  },
  {
    name: "Planner",
    href: "/planner",
    icon: "📝",
  },
  {
    name: "Calendar",
    href: "/calendar",
    icon: "📅",
  },
  {
    name: "Chapters",
    href: "/chapters",
    icon: "📚",
  },
  {
    name: "Revision",
    href: "/revision",
    icon: "🔁",
  },
  {
    name: "Tests",
    href: "/tests",
    icon: "📊",
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: "📈",
  },
  {
    name: "History",
    href: "/history",
    icon: "🕒",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-slate-900 text-white h-screen sticky top-0 p-6">

      <h1 className="text-3xl font-bold mb-10">
        📚 Study OS
      </h1>

      <nav className="space-y-3">

        {links.map((link) => (

          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-xl px-4 py-3 transition ${
              pathname === link.href
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            {link.icon} {link.name}
          </Link>

        ))}

      </nav>

    </aside>
  );
}