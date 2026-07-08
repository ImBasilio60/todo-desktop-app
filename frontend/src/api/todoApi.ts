import apiClient from "./client";
import type {
  Todo,
  TodoFormData,
  TodoUpdateData,
  PaginatedResponse,
} from "../types/todo";

export const todoApi = {
  async getAll(params?: Record<string, string>): Promise<PaginatedResponse<Todo>> {
    const response = await apiClient.get<PaginatedResponse<Todo>>("/todos/", {
      params,
    });
    return response.data;
  },

  async getById(id: number): Promise<Todo> {
    const response = await apiClient.get<Todo>(`/todos/${id}/`);
    return response.data;
  },

  async create(data: TodoFormData): Promise<Todo> {
    const response = await apiClient.post<Todo>("/todos/", data);
    return response.data;
  },

  async update(id: number, data: TodoUpdateData): Promise<Todo> {
    const response = await apiClient.patch<Todo>(`/todos/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/todos/${id}/`);
  },

  async toggle(id: number): Promise<Todo> {
    const response = await apiClient.post<Todo>(`/todos/${id}/toggle/`);
    return response.data;
  },
};
