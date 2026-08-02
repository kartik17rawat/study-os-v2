"use client";

import Card from "@/components/common/Card";

export default function ProfileHeader() {
  return (
    <Card>
      <h1 className="text-3xl font-bold">
        My Profile
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your Study OS profile.
      </p>
    </Card>
  );
}