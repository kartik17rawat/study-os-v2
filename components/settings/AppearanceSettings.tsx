"use client";

import Card from "@/components/common/Card";

export default function AppearanceSettings() {
  return (
    <Card title="Appearance">
      <div className="flex justify-between items-center">
        <span>Dark Mode</span>

        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white">
          Coming Soon
        </button>
      </div>
    </Card>
  );
}