export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TodoFormData {
  title: string;
  description?: string;
}

export interface TodoUpdateData {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export enum TodoFilterStatus {
  ALL = "all",
  COMPLETED = "completed",
  PENDING = "pending",
}

export enum TodoSortField {
  TITLE = "title",
  CREATED_AT = "created_at",
  UPDATED_AT = "updated_at",
}

export type TodoSortDirection = "" | "-";
