import { useState } from "react";
import type { Todo, TodoFormData } from "../types/todo";
import { TodoFilterStatus } from "../types/todo";
import { TodoItem } from "./TodoItem";
import { TodoForm } from "./TodoForm";
import { TodoFilter } from "./TodoFilter";
import { TodoSearch } from "./TodoSearch";
import { TodoSort } from "./TodoSort";
import { LoadingSpinner } from "./LoadingSpinner";
import { useTodos } from "../hooks/useTodos";

export function TodoList() {
  const {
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
  } = useTodos();

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleEditSubmit = async (data: TodoFormData) => {
    if (!editingTodo) return;
    await updateTodo(editingTodo.id, data);
    setEditingTodo(null);
  };

  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>To-Do Desktop</h1>
        <p className="todo-count">
          {totalCount} tâche{totalCount !== 1 ? "s" : ""}
        </p>
      </header>

      <section className="todo-controls">
        <TodoSearch value={searchQuery} onChange={setSearchQuery} />
        <div className="control-row">
          <TodoFilter value={filterStatus} onChange={setFilterStatus} />
          <TodoSort
            sortField={sortField}
            sortDirection={sortDirection}
            onSortFieldChange={setSortField}
            onSortDirectionChange={setSortDirection}
          />
        </div>
      </section>

      <section className="todo-form-section">
        {editingTodo ? (
          <TodoForm
            key={editingTodo.id}
            initialData={{
              title: editingTodo.title,
              description: editingTodo.description,
            }}
            onSubmit={handleEditSubmit}
            isEditing
            onCancel={() => setEditingTodo(null)}
          />
        ) : (
          <TodoForm onSubmit={addTodo} />
        )}
      </section>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <LoadingSpinner message="Chargement des tâches..." />
      ) : todos.length === 0 ? (
        <p className="empty-state">
          {searchQuery || filterStatus !== TodoFilterStatus.ALL
            ? "Aucune tâche ne correspond aux critères."
            : "Aucune tâche pour le moment. Ajoutez-en une !"}
        </p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={handleEdit}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
