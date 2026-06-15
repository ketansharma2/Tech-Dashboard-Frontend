import axiosInstance from "@/lib/axios";
import {
  Task,
  CreateTaskPayload,
  UpdateTaskPayload,
  TaskFilters,
} from "@/types/task.types";

export interface TasksResponse {
  data: Task[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface DashboardSummary {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  myDayTasks: number;
  importantTasks: number;
  plannedTasks: number;
  assignedTasks: number;
  meetingTasks: number;
  overdueTasks: number;
}

export const taskService = {
  async getTasks(filters?: TaskFilters): Promise<TasksResponse> {
    const params = new URLSearchParams();

    if (filters?.search) params.append("search", filters.search);
    if (filters?.priority && filters.priority.length > 0) {
      filters.priority.forEach((p) => params.append("priority", p));
    }
    if (filters?.status && filters.status.length > 0) {
      filters.status.forEach((s) => params.append("status", s));
    }
    if (filters?.assigneeId) params.append("assigneeId", filters.assigneeId);
    if (filters?.isCompleted !== undefined)
      params.append("isCompleted", String(filters.isCompleted));
    if (filters?.isImportant !== undefined)
      params.append("isImportant", String(filters.isImportant));
    if (filters?.isMyDay !== undefined)
      params.append("isMyDay", String(filters.isMyDay));
    if (filters?.dueDateFrom) params.append("dueDateFrom", filters.dueDateFrom);
    if (filters?.dueDateTo) params.append("dueDateTo", filters.dueDateTo);
    if (filters?.isMeeting !== undefined)
      params.append("isMeeting", String(filters.isMeeting));
    if (filters?.tags && filters.tags.length > 0) {
      filters.tags.forEach((t) => params.append("tags", t));
    }
    if (filters?.sortBy) params.append("sortBy", filters.sortBy);
    if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder);

    const response = await axiosInstance.get<TasksResponse>("/tasks", {
      params,
    });
    return response.data;
  },

  async getTask(id: string): Promise<Task> {
    const response = await axiosInstance.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  async createTask(payload: CreateTaskPayload): Promise<Task> {
    const response = await axiosInstance.post<Task>("/tasks", payload);
    return response.data;
  },

  async updateTask(id: string, payload: Omit<UpdateTaskPayload, 'id'>): Promise<Task> {
    const response = await axiosInstance.patch<Task>(`/tasks/${id}`, payload);
    return response.data;
  },

  async deleteTask(id: string): Promise<void> {
    await axiosInstance.delete(`/tasks/${id}`);
  },

  async toggleComplete(id: string, isCompleted: boolean): Promise<Task> {
    const response = await axiosInstance.patch<Task>(
      `/tasks/${id}/complete`,
      { isCompleted }
    );
    return response.data;
  },

  async toggleImportant(id: string, isImportant: boolean): Promise<Task> {
    const response = await axiosInstance.patch<Task>(
      `/tasks/${id}/important`,
      { isImportant }
    );
    return response.data;
  },

  async toggleMyDay(id: string, isMyDay: boolean): Promise<Task> {
    const response = await axiosInstance.patch<Task>(`/tasks/${id}/my-day`, {
      isMyDay,
    });
    return response.data;
  },

  async assignTask(id: string, assigneeId: string | null): Promise<Task> {
    const response = await axiosInstance.patch<Task>(`/tasks/${id}/assign`, {
      assigneeId,
    });
    return response.data;
  },

  async getMyDayTasks(): Promise<TasksResponse> {
    const response = await axiosInstance.get<TasksResponse>("/tasks/my-day");
    return response.data;
  },

  async getImportantTasks(): Promise<TasksResponse> {
    const response = await axiosInstance.get<TasksResponse>(
      "/tasks/important"
    );
    return response.data;
  },

  async getPlannedTasks(): Promise<TasksResponse> {
    const response = await axiosInstance.get<TasksResponse>("/tasks/planned");
    return response.data;
  },

  async getAssignedTasks(): Promise<TasksResponse> {
    const response = await axiosInstance.get<TasksResponse>("/tasks/assigned");
    return response.data;
  },

  async getMeetingTasks(): Promise<TasksResponse> {
    const response = await axiosInstance.get<TasksResponse>("/tasks/meetings");
    return response.data;
  },

  async getDashboardSummary(): Promise<DashboardSummary> {
    const response = await axiosInstance.get<DashboardSummary>(
      "/tasks/dashboard"
    );
    return response.data;
  },
};
