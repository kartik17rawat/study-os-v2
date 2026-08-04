export type NotificationType =
  | "Task"
  | "Test"
  | "Revision"
  | "Reminder"
  | "Achievement";

export type NotificationPriority =
  | "High"
  | "Medium"
  | "Low";

export interface Notification {
  id: string;

  title: string;

  message: string;

  type: NotificationType;

  priority: NotificationPriority;

  date: string;

  read: boolean;

  actionUrl?: string;
}