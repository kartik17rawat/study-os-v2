"use client";

interface Props {
  productivity: number;
}

export default function PerformanceCard({
  productivity,
}: Props) {
  let message = "Needs Improvement";

  if (productivity >= 90)
    message = "Excellent";

  else if (productivity >= 75)
    message = "Very Good";

  else if (productivity >= 60)
    message = "Good";

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-4">
        📈 Performance
      </h2>

      <h1 className="text-5xl font-bold">
        {productivity}%
      </h1>

      <p className="mt-3 text-gray-500">
        {message}
      </p>

    </div>
  );
}