import type { TodoSortField, TodoSortDirection } from "../types/todo";

interface TodoSortProps {
  sortField: TodoSortField;
  sortDirection: TodoSortDirection;
  onSortFieldChange: (field: TodoSortField) => void;
  onSortDirectionChange: (direction: TodoSortDirection) => void;
}

const fieldOptions: { value: TodoSortField; label: string }[] = [
  { value: "created_at", label: "Date de création" },
  { value: "updated_at", label: "Date de modification" },
  { value: "title", label: "Titre" },
];

export function TodoSort({
  sortField,
  sortDirection,
  onSortFieldChange,
  onSortDirectionChange,
}: TodoSortProps) {
  const toggleDirection = () => {
    onSortDirectionChange(sortDirection === "-" ? "" : "-");
  };

  return (
    <div className="todo-sort">
      <select
        value={sortField}
        onChange={(e) => onSortFieldChange(e.target.value as TodoSortField)}
        aria-label="Trier par"
      >
        {fieldOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <button
        onClick={toggleDirection}
        className="sort-direction-btn"
        aria-label={sortDirection === "-" ? "Ordre décroissant" : "Ordre croissant"}
        title={sortDirection === "-" ? "Descendant" : "Ascendant"}
      >
        {sortDirection === "-" ? "↓" : "↑"}
      </button>
    </div>
  );
}
