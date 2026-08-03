import { Images, FlaskConical, Wallet, type LucideIcon } from "lucide-react";
import type { Tab } from "../state/app";

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "gallery", label: "Galería", icon: Images },
  { id: "lab", label: "Laboratorio IA", icon: FlaskConical },
  { id: "profile", label: "Perfil", icon: Wallet },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
      <div
        className="mx-auto flex max-w-md items-stretch justify-around"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className="group relative flex flex-1 flex-col items-center gap-1 py-3 transition"
            >
              <span
                className={`absolute -top-px h-0.5 w-10 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                    : "bg-transparent"
                }`}
              />
              <Icon
                size={22}
                className={`transition-all duration-200 ${
                  isActive
                    ? "text-cyan-500 scale-110 dark:text-cyan-400"
                    : "text-slate-400 group-active:scale-95 dark:text-slate-500"
                }`}
                strokeWidth={isActive ? 2.4 : 2}
              />
              <span
                className={`text-[11px] font-medium transition-colors ${
                  isActive ? "text-cyan-600 dark:text-cyan-300" : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
