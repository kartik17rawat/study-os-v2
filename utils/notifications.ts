import { Task } from "@/types/task";
import { Test } from "@/types/test";
import { Revision } from "@/types/revision";
import { Notification } from "@/types/notification";

export function generateNotifications(
  tasks: Task[],
  tests: Test[],
  revisions: Revision[]
): Notification[] {
  const notifications: Notification[] = [];

  const today = new Date().toISOString().split("T")[0];

  // Pending High Priority Tasks
  tasks
    .filter(
      (task) =>
        task.status === "Pending" &&
        task.priority === "High"
    )
    .forEach((task) => {
      notifications.push({
        id: task._id,
        title: "High Priority Task",
        message: task.title,
        type: "Task",
        priority: "High",
        date: task.dueDate,
        read: false,
        actionUrl: "/planner",
      });
    });

  // Today's Revisions
  revisions
    .filter(
      (revision) =>
        revision.revisionDate.split("T")[0] === today
    )
    .forEach((revision) => {
      notifications.push({
        id: revision._id,
        title: "Revision Today",
        message: revision.title,
        type: "Revision",
        priority: "Medium",
        date: revision.revisionDate,
        read: false,
        actionUrl: "/revision",
      });
    });

  // Upcoming Tests
  tests
    .filter((test) => test.status !== "Analyzed")
    .forEach((test) => {
      notifications.push({
        id: test._id,
        title: "Upcoming Test",
        message: test.title,
        type: "Test",
        priority: "High",
        date: test.testDate,
        read: false,
        actionUrl: "/tests",
      });
    });

  notifications.sort(
    (a, b) =>
      new Date(a.date).getTime() -
      new Date(b.date).getTime()
  );

  return notifications;
}