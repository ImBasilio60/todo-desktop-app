import { useState, type FormEvent } from "react";
import type { TodoFormData } from "../types/todo";

interface TodoFormProps {
  onSubmit: (data: TodoFormData) => Promise<void>;
  initialData?: TodoFormData;
  isEditing?: boolean;
  onCancel?: () => void;
}

export function TodoForm({
  onSubmit,
  initialData,
  isEditing = false,
  onCancel,
}: TodoFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Le titre est requis.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ title: trimmed, description: description.trim() });
      if (!isEditing) {
        setTitle("");
        setDescription("");
      }
    } catch {
      setError("Erreur lors de l'enregistrement.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="todo-title">Titre</label>
        <input
          id="todo-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nouvelle tâche..."
          maxLength={255}
          required
          autoFocus={!isEditing}
        />
      </div>
      <div className="form-group">
        <label htmlFor="todo-description">Description</label>
        <textarea
          id="todo-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description optionnelle..."
          rows={3}
        />
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting
            ? "Enregistrement..."
            : isEditing
              ? "Modifier"
              : "Ajouter"}
        </button>
        {isEditing && onCancel && (
          <button type="button" onClick={onCancel} className="btn-cancel">
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
