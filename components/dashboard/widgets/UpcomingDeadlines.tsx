"use client";

interface Deadline {
  id: string;
  title: string;
  type: "Task" | "Test" | "Revision";
  subject: string;
  date: string;
}

interface Props {
  deadlines: Deadline[];
}

export default function UpcomingDeadlines({
  deadlines,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          📅 Upcoming Deadlines
        </h2>

        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {deadlines.length}
        </span>

      </div>

      {deadlines.length === 0 ? (

        <div className="text-center py-10">

          <p className="text-gray-500">
            No upcoming deadlines.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {deadlines.map((item) => (

            <div
              key={item.id}
              className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50 transition"
            >

              <div>

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.subject}
                </p>

              </div>

              <div className="text-right">

                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    item.type === "Task"
                      ? "bg-blue-100 text-blue-700"
                      : item.type === "Test"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.type}
                </span>

                <p className="mt-2 text-sm text-gray-500">
                  {new Date(
                    item.date
                  ).toLocaleDateString()}
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}