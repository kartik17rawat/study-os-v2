import Link from "next/link";

export default function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-blue-600 text-white rounded-2xl p-6">

      <h1 className="text-3xl font-bold">
        📚 Study OS
      </h1>

      <p className="mt-2">{today}</p>

      <div className="flex flex-wrap gap-3 mt-6">

        <Link
          href="/"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          Dashboard
        </Link>

        <Link
          href="/planner"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          Planner
        </Link>

        <Link
          href="/calendar"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          Calendar
        </Link>

        <Link
          href="/history"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          History
        </Link>
        <Link
  href="/analytics"
  className="bg-white text-blue-600 px-4 py-2 rounded-lg"
>
  Analytics
</Link>
      </div>

    </header>
  );
}