import { useState } from "react";
import type { Todo } from "../types/todo";
import { formatDate } from "../utils/formatters";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  const handleToggle = async () => {
    setToggling(true);
    try {
      await onToggle(todo.id);
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Supprimer « ${todo.title} » ?`)) return;
    setDeleting(true);
    try {
      await onDelete(todo.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-item-content">
        <label className="todo-checkbox-label">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            disabled={toggling}
            aria-label={`Marquer « ${todo.title} » comme ${todo.completed ? "non terminée" : "terminée"}`}
          />
          <span className="checkmark" />
        </label>
        <div className="todo-item-text">
          <span className={`todo-title ${todo.completed ? "line-through" : ""}`}>
            {todo.title}
          </span>
          {todo.description && (
            <p className="todo-description">{todo.description}</p>
          )}
          <span className="todo-dates">
            Créée le {formatDate(todo.created_at)}
            {todo.updated_at !== todo.created_at &&
              ` · Modifiée le ${formatDate(todo.updated_at)}`}
          </span>
        </div>
      </div>
      <div className="todo-item-actions">
        <button
          onClick={() => onEdit(todo)}
          className="btn-edit"
          aria-label="Modifier"
          title="Modifier"
        >
          ✎
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="btn-delete"
          aria-label="Supprimer"
          title="Supprimer"
        >
          ✕
        </button>
      </div>
    </li>
  );
}
