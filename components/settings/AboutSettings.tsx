"use client";

import Card from "@/components/common/Card";

export default function AboutSettings() {
  return (
    <Card title="About">
      <div className="space-y-2">
        <p>
          <strong>Study OS</strong>
        </p>

        <p>Version: 2.0</p>

        <p>Designed for JEE Aspirants</p>

        <p>Built with Next.js + TypeScript + Tailwind CSS</p>
      </div>
    </Card>
  );
}
