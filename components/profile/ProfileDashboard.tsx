"use client";

import ProfileHeader from "./ProfileHeader";
import ProfileCard from "./ProfileCard";
import ProfileStats from "./ProfileStats";
import ProfileEditor from "./ProfileEditor";
import Achievements from "./Achievements";

export default function ProfileDashboard() {
  return (
    <div className="space-y-6">

      <ProfileHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <ProfileCard />

        <ProfileStats />

        <Achievements />

      </div>

      <ProfileEditor />

    </div>
  );
}