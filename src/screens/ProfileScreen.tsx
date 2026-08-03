import { useState } from "react";
import {
  Sparkles,
  PlayCircle,
  CheckCircle2,
  Gift,
  History,
  ChevronRight,
  Crown,
} from "lucide-react";
import { useCredits } from "../state/credits";

export function ProfileScreen() {
  const { credits, addCredits } = useCredits();
  const [adState, setAdState] = useState<"idle" | "loading" | "success">("idle");
  const [toast, setToast] = useState<string | null>(null);

  const watchAd = () => {
    if (adState !== "idle") return;
    setAdState("loading");
    setTimeout(() => {
      addCredits(20);
      setAdState("success");
      setToast("+20 Créditos añadidos");
      setTimeout(() => {
        setAdState("idle");
        setToast(null);
      }, 2200);
    }, 5000);
  };

  return (
    <div className="px-4 pb-24 pt-3">
      {/* Balance card */}
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-white to-slate-50 p-5 dark:from-slate-900 dark:to-slate-900/40">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/30">
            <Sparkles size={22} className="text-white" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tu saldo
            </p>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {credits}{" "}
              <span className="text-lg font-semibold text-cyan-600 dark:text-cyan-300">
                Créditos
              </span>
            </p>
          </div>
        </div>
        <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
            style={{ width: `${Math.min(100, (credits / 100) * 100)}%` }}
          />
        </div>
        <p className="relative mt-2 text-[11px] text-slate-500 dark:text-slate-500">
          Recarga para seguir transformando tus fotos con IA
        </p>
      </div>

      {/* Free credits */}
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2">
          <Gift size={16} className="text-cyan-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Obtener Créditos Gratis
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
          {adState === "loading" ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-500/20 border-t-cyan-400" />
                <PlayCircle size={24} className="text-cyan-300" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Cargando anuncio con recompensa…
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  No cierres la app. +20 créditos al finalizar.
                </p>
              </div>
              <div className="h-1.5 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              </div>
            </div>
          ) : adState === "success" ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <CheckCircle2 size={40} className="text-cyan-400" />
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                ¡Recompensa reclamada!
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">+20 créditos añadidos</p>
            </div>
          ) : (
            <button
              onClick={watchAd}
              className="flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-blue-500/10 p-3 text-left ring-1 ring-cyan-500/20 transition active:scale-[0.99]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20">
                <PlayCircle size={24} className="text-cyan-300" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Ver Video Publicitario
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mira un anuncio corto y gana créditos
                </p>
              </div>
              <span className="rounded-full bg-cyan-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-cyan-500/25">
                +20
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Premium plans (decorative) */}
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2">
          <Crown size={16} className="text-cyan-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Planes Premium
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "Starter", amount: "100", price: "$2.99" },
            { name: "Pro", amount: "500", price: "$9.99", featured: true },
          ].map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl border p-4 ${
                p.featured
                  ? "border-cyan-500/40 bg-cyan-500/5"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60"
              }`}
            >
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {p.name}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {p.amount}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">créditos</p>
              <button
                className={`mt-3 w-full rounded-xl py-2 text-xs font-semibold transition active:scale-95 ${
                  p.featured
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {p.price}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* History (decorative) */}
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2">
          <History size={16} className="text-cyan-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Actividad reciente
          </h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60">
          {[
            { label: "Superresolución HD", cost: -10 },
            { label: "Anuncio recompensado", cost: 20 },
            { label: "Eliminar Fondo", cost: -5 },
          ].map((h, i) => (
            <div
              key={i}
              className="flex items-center justify-between border-b border-slate-100 px-4 py-3 last:border-0 dark:border-slate-800/60"
            >
              <span className="text-sm text-slate-700 dark:text-slate-300">{h.label}</span>
              <span
                className={`text-sm font-semibold ${
                  h.cost > 0 ? "text-cyan-600 dark:text-cyan-400" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {h.cost > 0 ? "+" : ""}
                {h.cost}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Settings list (decorative) */}
      <button className="mt-6 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
        <span className="text-sm text-slate-700 dark:text-slate-300">Ajustes de la cuenta</span>
        <ChevronRight size={18} className="text-slate-400 dark:text-slate-500" />
      </button>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 animate-slide-up">
          <div className="flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900 px-5 py-3 shadow-2xl shadow-cyan-500/20">
            <CheckCircle2 size={18} className="text-cyan-400" />
            <span className="text-sm font-semibold text-white">{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
