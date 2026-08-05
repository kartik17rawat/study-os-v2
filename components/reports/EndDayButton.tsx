"use client";

import Button from "@/components/common/Button";

export default function EndDayButton() {
  return (
    <div className="flex justify-end">
      <Button
        variant="success"
        onClick={() => alert("Day Completed Successfully!")}
      >
        End Day
      </Button>
    </div>
  );
}
