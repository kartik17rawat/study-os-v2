"use client";

interface Props {
  topics: string[];
}

export default function WeakTopics({ topics }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-5">Weak Topics</h2>

      {topics.length === 0 ? (
        <p>No Weak Topics</p>
      ) : (
        <ul className="space-y-2">
          {topics.map((topic) => (
            <li key={topic} className="bg-red-100 p-3 rounded-lg">
              {topic}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
