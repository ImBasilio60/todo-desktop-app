import type { TodoFilterStatus } from "../types/todo";

interface TodoFilterProps {
  value: TodoFilterStatus;
  onChange: (status: TodoFilterStatus) => void;
}

const options: { value: TodoFilterStatus; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "pending", label: "En cours" },
  { value: "completed", label: "Terminées" },
];

export function TodoFilter({ value, onChange }: TodoFilterProps) {
  return (
    <div className="todo-filter">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`filter-btn ${value === opt.value ? "active" : ""}`}
          aria-pressed={value === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
