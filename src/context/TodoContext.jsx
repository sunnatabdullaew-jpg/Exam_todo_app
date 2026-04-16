import { createContext, useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:3001/todos";

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    axios.get(BASE_URL).then((res) => {
      setTodos(res.data);
    });
  }, []);

  async function addTodo(title) {
    const newTodo = { title, completed: false };
    const res = await axios.post(BASE_URL, newTodo);
    setTodos((prev) => [...prev, res.data]);
  }


  async function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);
    const res = await axios.patch(`${BASE_URL}/${id}`, {
      completed: !todo.completed,
    });
    setTodos((prev) => prev.map((t) => (t.id === id ? res.data : t)));
  }


  async function deleteTodo(id) {
    await axios.delete(`${BASE_URL}/${id}`);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <TodoContext.Provider
      value={{ todos, filter, setFilter, addTodo, toggleTodo, deleteTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
}
