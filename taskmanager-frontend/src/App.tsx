import { useTasks } from "./hooks/useTasks";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import "./App.css";

function App() {
  const { tasks, loading, error, createTask, toggleTask, deleteTask } =
    useTasks();

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Task Manager</h1>
          {totalCount > 0 && (
            <p className="stats">
              {completedCount} of {totalCount} completed
            </p>
          )}
        </header>

        <main className="main">
          {error && <ErrorMessage message={error} />}

          <TaskForm onSubmit={async (title) => { await createTask(title); }} />

          {loading ? (
            <LoadingSpinner />
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
