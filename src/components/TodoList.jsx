import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  // useTodo hooki o'rniga useContext ishlatamiz
  const { todos, filter } = useContext(TodoContext);

  const filtered = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <p className="text-center text-zinc-600 text-sm py-8 tracking-wide">
        — Vazifalar yo'q —
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
