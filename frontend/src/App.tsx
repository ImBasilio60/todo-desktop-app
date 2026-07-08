import { ErrorBoundary } from "./components/ErrorBoundary";
import { TodoList } from "./components/TodoList";

export default function App() {
  return (
    <ErrorBoundary>
      <main className="app-container">
        <TodoList />
      </main>
    </ErrorBoundary>
  );
}
