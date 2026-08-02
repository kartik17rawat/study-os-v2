"use client";

import Card from "@/components/common/Card";

export default function NotificationSettings() {
  return (
    <Card title="Notifications">
      <div className="flex justify-between items-center">
        <span>Study Reminders</span>

        <input type="checkbox" defaultChecked />
      </div>
    </Card>
  );
}