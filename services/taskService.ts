export interface TaskPayload {
  title: string;
  subject: string;
  chapter: string;

  priority: "Low" | "Medium" | "High";

  status: "Pending" | "Completed";

  dueDate: string;

  estimatedTime?: number;

  topic?: string;

  notes?: string;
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

  async updateTask(id: string, task: Partial<TaskPayload>) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(task),
    });

    if (!res.ok) {
      throw new Error("Failed to update task");
    }

    return res.json();
  },

  async deleteTask(id: string) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to delete task");
    }

    return res.json();
  },
};
