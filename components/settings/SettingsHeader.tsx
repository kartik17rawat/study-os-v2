"use client";

import Card from "@/components/common/Card";

export default function SettingsHeader() {
  return (
    <Card>
      <h1 className="text-3xl font-bold">
        Settings
      </h1>

      <p className="text-gray-500 mt-2">
        Configure your Study OS preferences.
      </p>
    </Card>
  );
}