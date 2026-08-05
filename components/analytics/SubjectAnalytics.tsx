"use client";

import Card from "@/components/common/Card";

export default function SubjectAnalytics() {
  return (
    <Card title="Subject Analytics">
      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Physics</span>
          <span>0%</span>
        </div>

        <div className="flex justify-between">
          <span>Chemistry</span>
          <span>0%</span>
        </div>

        <div className="flex justify-between">
          <span>Maths</span>
          <span>0%</span>
        </div>
      </div>
    </Card>
  );
}
