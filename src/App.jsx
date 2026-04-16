import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";

export default function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-black flex items-start justify-center pt-16 px-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-yellow-400 tracking-tight uppercase">
              Todo App
            </h1>
            <p className="text-zinc-500 text-sm mt-1 tracking-widest uppercase">
              Vazifalarni boshqarish
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-700/60 rounded-2xl shadow-2xl shadow-yellow-400/5 p-6">
            <TodoForm />
            <FilterBar />
            <TodoList />
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}
