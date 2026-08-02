"use client";

import { useState } from "react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function ProfileEditor() {
  const [name, setName] = useState("Kartik Rawat");
  const [target, setTarget] = useState("IIT JEE 2028");
  const [school, setSchool] = useState("Allen Career Institute");

  function saveProfile() {
    localStorage.setItem(
      "study-os-profile",
      JSON.stringify({
        name,
        target,
        school,
      })
    );

    alert("Profile Saved Successfully!");
  }

  return (
    <Card title="Edit Profile">
      <div className="space-y-4">

        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />

        <Input
          placeholder="School / Coaching"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
        />

        <Button
          variant="primary"
          onClick={saveProfile}
        >
          Save Profile
        </Button>

      </div>
    </Card>
  );
}