"use client";

import Card from "@/components/common/Card";
import Button from "@/components/common/Button";

export default function QuickActions() {

  return (

    <Card title="Quick Actions">

      <div className="grid grid-cols-2 gap-4">

        <Button>
          Add Task
        </Button>

        <Button variant="success">
          Add Revision
        </Button>

        <Button variant="secondary">
          Add Test
        </Button>

        <Button variant="danger">
          View History
        </Button>

      </div>

    </Card>

  );

}