"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";

export default function StorageSettings() {
  function clearData() {
    if (confirm("Delete all Study OS data?")) {
      localStorage.clear();
      alert("All local data has been cleared.");
    }
  }

  return (
    <Card title="Storage">
      <Button
        variant="danger"
        onClick={clearData}
      >
        Clear Local Data
      </Button>
    </Card>
  );
}