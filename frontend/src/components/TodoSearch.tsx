interface TodoSearchProps {
  value: string;
  onChange: (query: string) => void;
}

export function TodoSearch({ value, onChange }: TodoSearchProps) {
  return (
    <div className="todo-search">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher une tâche..."
        aria-label="Rechercher une tâche"
      />
    </div>
  );
}
