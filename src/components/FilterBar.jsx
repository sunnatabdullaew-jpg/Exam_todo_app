import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const filters = [
  { value: "all", label: "Barchasi" },
  { value: "active", label: "Bajarilmagan" },
  { value: "completed", label: "Bajarilgan" },
];

export default function FilterBar() {
  const { filter, setFilter } = useContext(TodoContext);

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            filter === f.value
              ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/30"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
