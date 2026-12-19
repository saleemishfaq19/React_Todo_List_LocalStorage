import { useContext } from "react";
import { UserContext } from "./Context";

function TodoItems({ todo }) {
  const { delItem, toggleComplete, editTodo } =
    useContext(UserContext);

  return (
    <div
      className={`
        group
        flex flex-col gap-3
        w-full
        rounded-2xl
        border
        p-3.5
        backdrop-blur-md
        transition duration-300
        sm:flex-row sm:items-center
        ${
          todo.complete
            ? "border-indigo-400/40 bg-indigo-500/[0.08] shadow-[0_0_0_1px_rgba(129,140,248,0.2),0_10px_30px_rgba(99,102,241,0.15)]"
            : "border-white/10 bg-white/[0.05] shadow-[0_6px_20px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]"
        }
      `}
    >
      {/* Status dot */}
      <span
        className={`
          hidden h-2.5 w-2.5 shrink-0 rounded-full sm:block
          ${
            todo.complete
              ? "animate-pulse bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.9)]"
              : "bg-emerald-400/80 shadow-[0_0_10px_rgba(52,211,153,0.6)]"
          }
        `}
      />

      <input
        type="text"
        value={todo.todo}
        readOnly={!todo.complete}
        onChange={(e) =>
          editTodo(todo.id, e.target.value)
        }
        className={`
          min-w-0 flex-1
          rounded-xl
          px-4 py-2.5
          font-medium
          outline-none
          transition
          ${
            todo.complete
              ? "border border-indigo-400/50 bg-white/10 text-white focus:ring-4 focus:ring-indigo-500/25"
              : "cursor-default border border-transparent bg-transparent text-slate-200"
          }
        `}
      />

      <div className="flex gap-2 sm:shrink-0">
        <button
          onClick={() => toggleComplete(todo.id)}
          className={`
            flex-1 sm:flex-none
            rounded-xl
            px-5 py-2.5
            text-sm font-semibold
            transition duration-300
            active:scale-95
            ${
              todo.complete
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_8px_20px_rgba(16,185,129,0.35)] hover:brightness-110"
                : "border border-indigo-400/30 bg-indigo-500/15 text-indigo-200 hover:bg-indigo-500/30 hover:text-white"
            }
          `}
        >
          {todo.complete ? "Save" : "Edit"}
        </button>

        <button
          onClick={() => delItem(todo.id)}
          className="
            flex-1 sm:flex-none
            rounded-xl
            border border-rose-400/30
            bg-rose-500/15
            px-5 py-2.5
            text-sm font-semibold
            text-rose-200
            transition duration-300
            hover:bg-rose-500
            hover:text-white
            hover:shadow-[0_8px_20px_rgba(244,63,94,0.4)]
            active:scale-95
          "
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItems;
