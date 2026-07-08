import { TodoSortField } from "../types/todo";
import type { TodoSortDirection } from "../types/todo";

interface TodoSortProps {
  sortField: TodoSortField;
  sortDirection: TodoSortDirection;
  onSortFieldChange: (field: TodoSortField) => void;
  onSortDirectionChange: (direction: TodoSortDirection) => void;
}

const fieldOptions: { value: TodoSortField; label: string }[] = [
  { value: TodoSortField.CREATED_AT, label: "Date de création" },
  { value: TodoSortField.UPDATED_AT, label: "Date de modification" },
  { value: TodoSortField.TITLE, label: "Titre" },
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
