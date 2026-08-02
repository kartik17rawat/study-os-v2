"use client";

import Card from "@/components/common/Card";

export default function ReportsHeader() {
  return (
    <Card>
      <div>
        <h1 className="text-3xl font-bold">
          Reports
        </h1>

        <p className="text-gray-500 mt-2">
          Daily, Weekly and Monthly Study Reports
        </p>
      </div>
    </Card>
  );
}