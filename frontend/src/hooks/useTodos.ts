import { useState, useEffect, useCallback, useRef } from "react";
import { todoApi } from "../api/todoApi";
import type {
  Todo,
  TodoFormData,
  TodoUpdateData,
  TodoSortDirection,
} from "../types/todo";
import { TodoFilterStatus, TodoSortField } from "../types/todo";
import { ERROR_MESSAGES } from "../utils/constants";

interface UseTodosReturn {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  filterStatus: TodoFilterStatus;
  sortField: TodoSortField;
  sortDirection: TodoSortDirection;
  searchQuery: string;
  setFilterStatus: (status: TodoFilterStatus) => void;
  setSortField: (field: TodoSortField) => void;
  setSortDirection: (direction: TodoSortDirection) => void;
  setSearchQuery: (query: string) => void;
  addTodo: (data: TodoFormData) => Promise<void>;
  updateTodo: (id: number, data: TodoUpdateData) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  toggleTodo: (id: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [filterStatus, setFilterStatus] = useState<TodoFilterStatus>(TodoFilterStatus.ALL);
  const [sortField, setSortField] = useState<TodoSortField>(TodoSortField.CREATED_AT);
  const [sortDirection, setSortDirection] = useState<TodoSortDirection>("-");
  const [searchQuery, setSearchQuery] = useState("");

  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debouncedSearch = useRef(searchQuery);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      debouncedSearch.current = searchQuery;
      fetchTodos();
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  const buildParams = useCallback(() => {
    const params: Record<string, string> = {};
    if (filterStatus === "completed") {
      params.completed = "true";
    } else if (filterStatus === "pending") {
      params.completed = "false";
    }
    if (debouncedSearch.current) {
      params.search = debouncedSearch.current;
    }
    params.ordering = `${sortDirection}${sortField}`;
    return params;
  }, [filterStatus, sortField, sortDirection]);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = buildParams();
      const response = await todoApi.getAll(params);
      setTodos(response.results);
      setTotalCount(response.count);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : ERROR_MESSAGES.FETCH_TODOS,
      );
    } finally {
      setLoading(false);
    }
  }, [buildParams]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (data: TodoFormData) => {
    setError(null);
    try {
      await todoApi.create(data);
      await fetchTodos();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : ERROR_MESSAGES.CREATE_TODO,
      );
      throw err;
    }
  }, [fetchTodos]);

  const updateTodo = useCallback(
    async (id: number, data: TodoUpdateData) => {
      setError(null);
      try {
        await todoApi.update(id, data);
        await fetchTodos();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : ERROR_MESSAGES.UPDATE_TODO,
        );
        throw err;
      }
    },
    [fetchTodos],
  );

  const deleteTodo = useCallback(
    async (id: number) => {
      setError(null);
      try {
        await todoApi.delete(id);
        await fetchTodos();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : ERROR_MESSAGES.DELETE_TODO,
        );
        throw err;
      }
    },
    [fetchTodos],
  );

  const toggleTodo = useCallback(
    async (id: number) => {
      setError(null);
      try {
        await todoApi.toggle(id);
        await fetchTodos();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : ERROR_MESSAGES.TOGGLE_TODO,
        );
        throw err;
      }
    },
    [fetchTodos],
  );

  return {
    todos,
    loading,
    error,
    totalCount,
    filterStatus,
    sortField,
    sortDirection,
    searchQuery,
    setFilterStatus,
    setSortField,
    setSortDirection,
    setSearchQuery,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refresh: fetchTodos,
  };
}
