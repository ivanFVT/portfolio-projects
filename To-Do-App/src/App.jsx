import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md bg-gray-950 p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-400">
          📝 Lista de Tareas
        </h1>
        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
}
