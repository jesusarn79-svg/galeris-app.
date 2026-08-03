import { Sparkles, Sun, Moon } from "lucide-react";
import { useCredits } from "../state/credits";
import { useTheme } from "../state/theme";

export function TopBar({ title }: { title: string }) {
  const { credits } = useCredits();
  const { theme, toggle } = useTheme();

  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-950/80"
      style={{ paddingTop: "calc(env(safe-area-inset-top) + 0.75rem)" }}
    >
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/30">
        <img src="/logo.jpg" alt="Logo GalerIA" className="w-8 h-8 rounded-lg object-cover" />
        </div>
        <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          aria-label="Cambiar tema"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition active:scale-90 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <div className="flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5">
          <Sparkles size={13} className="text-cyan-500 dark:text-cyan-400" />
          <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-200">
            {credits}
          </span>
        </div>
      </div>
    </header>
  );
}
