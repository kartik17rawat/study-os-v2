"use client";

interface Props {
  title: string;
  description?: string;
}

export default function EmptyState({
  title,
  description,
}: Props) {
  return (
    <div className="bg-white rounded-2xl border p-10 text-center">

      <div className="text-6xl mb-5">
        📂
      </div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="text-gray-500 mt-3">
          {description}
        </p>
      )}

    </div>
  );
}