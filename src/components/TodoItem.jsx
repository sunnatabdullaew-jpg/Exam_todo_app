import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  // useTodo hooki o'rniga useContext ishlatamiz
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <li className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-zinc-700/60 hover:border-yellow-400/40 hover:bg-zinc-800/60 transition-all group">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-4 h-4 accent-yellow-400 cursor-pointer"
        />
        <span
          className={`text-sm transition-all ${
            todo.completed ? "line-through text-zinc-500" : "text-zinc-100"
          }`}
        >
          {todo.title}
        </span>
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-zinc-600 hover:text-yellow-400 text-xs px-2 py-1 rounded-lg hover:bg-zinc-700 transition-all opacity-0 group-hover:opacity-100"
      >
        ✕
      </button>
    </li>
  );
}
