import { TodoFilterStatus } from "../types/todo";

interface TodoFilterProps {
  value: TodoFilterStatus;
  onChange: (status: TodoFilterStatus) => void;
}

const options: { value: TodoFilterStatus; label: string }[] = [
  { value: TodoFilterStatus.ALL, label: "Toutes" },
  { value: TodoFilterStatus.PENDING, label: "En cours" },
  { value: TodoFilterStatus.COMPLETED, label: "Terminées" },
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
