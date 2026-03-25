import { useTodos } from "../contexts/TodoContext";

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  if (todos.length === 0)
    return <p className="text-gray-400">No hay tareas aún 😴</p>;

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`flex justify-between items-center bg-gray-800 px-4 py-2 rounded-lg ${
            todo.completed ? "opacity-50" : ""
          }`}
        >
          <span
            onClick={() => toggleTodo(todo.id)}
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-400 hover:text-red-600 font-bold"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
