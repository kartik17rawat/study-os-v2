"use client";

interface Props {
  weakTopics: string[];
}

export default function WeakTopics({
  weakTopics,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-6">
        ⚠️ Weak Chapters
      </h2>

      {weakTopics.length === 0 ? (
        <p className="text-green-600 font-medium">
          🎉 No weak chapters detected.
        </p>
      ) : (
        <div className="space-y-3">
          {weakTopics.map((topic, index) => (
            <div
              key={`${topic}-${index}`}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <span className="font-medium">
                {topic}
              </span>

              <span className="text-red-600 font-bold">
                Needs Revision
              </span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}