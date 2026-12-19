import { useContext, useEffect, useState } from "react";
import { UserContext } from "./components/Context";
import TodoItems from "./components/TodoItems";

function App() {
  const [Msg, setMsg] = useState("");

  const { todos, addItem } = useContext(UserContext);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (Msg.trim() === "") return;

    addItem(Msg);
    setMsg("");
  };

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#070b18] via-[#0d1226] to-[#120a24] p-4 font-sans antialiased sm:p-6">

      {/* Background glow orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-32 h-[480px] w-[480px] animate-pulse rounded-full bg-indigo-500/30 blur-[120px]" />
        <div className="absolute -bottom-40 -right-32 h-[520px] w-[520px] animate-pulse rounded-full bg-fuchsia-500/25 blur-[130px] [animation-delay:1.5s]" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/15 blur-[100px]" />
      </div>

      {/* Card */}
      <div className="w-full max-w-2xl rounded-[28px] border border-white/10 bg-white/[0.05] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:p-10">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-2xl shadow-[0_10px_30px_rgba(139,92,246,0.5)]">
            ✓
          </div>

          <h1 className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Todo App
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            {todos.length === 0
              ? "Plan your day, one task at a time"
              : `${todos.length} ${todos.length === 1 ? "task" : "tasks"} on your list`}
          </p>
        </div>

        {/* Input row */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <div className="group relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-indigo-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </span>

            <input
              className="
                w-full
                rounded-2xl
                border border-white/10
                bg-white/[0.06]
                py-4 pl-12 pr-4
                font-medium
                text-white
                outline-none
                transition
                placeholder:font-normal
                placeholder:text-slate-500
                hover:bg-white/[0.09]
                focus:border-indigo-400/70
                focus:bg-white/[0.1]
                focus:ring-4
                focus:ring-indigo-500/20
              "
              type="text"
              placeholder="What needs to be done?"
              value={Msg}
              onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddTodo();
                }
              }}
            />
          </div>

          <button
            className="
              rounded-2xl
              bg-gradient-to-r from-indigo-500 to-fuchsia-500
              px-7 py-4
              font-semibold
              text-white
              shadow-[0_10px_30px_rgba(139,92,246,0.4)]
              transition duration-300
              hover:-translate-y-0.5
              hover:brightness-110
              hover:shadow-[0_16px_40px_rgba(139,92,246,0.6)]
              focus-visible:outline
              focus-visible:outline-[3px]
              focus-visible:outline-offset-[3px]
              focus-visible:outline-white/70
              active:translate-y-0
              active:scale-95
            "
            onClick={handleAddTodo}
          >
            Add Todo
          </button>
        </div>

        {/* List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-12 text-center">
              <div className="mb-3 text-5xl opacity-90">📝</div>
              <p className="text-lg font-semibold text-slate-200">
                No todos added yet.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Type something above and press Enter to get started.
              </p>
            </div>
          ) : (
            todos.map((item) => (
              <TodoItems key={item.id} todo={item} />
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
