"use client";

interface StatisticsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function StatisticsCard({
  title,
  value,
  subtitle,
}: StatisticsCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h3 className="text-gray-500 text-sm font-medium">
        {title}
      </h3>

      <h2 className="text-4xl font-bold mt-2">
        {value}
      </h2>

      {subtitle && (
        <p className="text-gray-400 mt-2">
          {subtitle}
        </p>
      )}

    </div>
  );
}