export interface TaskPayload {
  title: string;
  subject: string;
  chapter: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "Completed";
  dueDate: string;
}

function getAuthHeaders() {
  const token = localStorage.getItem("studyos_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export const taskService = {
  async getTasks() {
    const res = await fetch("/api/tasks", {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch tasks");
    }

    return res.json();
  },

  async createTask(task: TaskPayload) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(task),
    });

    if (!res.ok) {
      throw new Error("Failed to create task");
    }

    return res.json();
  },
};