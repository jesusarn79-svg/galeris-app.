import { useCredits } from "../state/credits";

export function InsufficientCreditsModal({
  open,
  onClose,
  onWatchAd,
}: {
  open: boolean;
  onClose: () => void;
  onWatchAd: () => void;
}) {
  const { credits } = useCredits();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm animate-slide-up rounded-3xl border border-cyan-500/20 bg-white p-6 shadow-2xl shadow-cyan-500/10 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 ring-1 ring-cyan-400/30">
          <span className="text-3xl">⚠️</span>
        </div>
        <h3 className="text-center text-xl font-bold text-slate-900 dark:text-white">
          Créditos Insuficientes
        </h3>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          No tienes suficientes créditos. Mira un anuncio rápido para recargar y
          seguir creando.
        </p>
        <div className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-center dark:bg-slate-800/60">
          <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-500">
            Saldo actual
          </span>
          <p className="text-lg font-semibold text-cyan-600 dark:text-cyan-300">{credits} Créditos</p>
        </div>
        <div className="mt-5 flex flex-col gap-2">
          <button
            onClick={onWatchAd}
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition active:scale-[0.98]"
          >
            Ver anuncio y recargar (+20)
          </button>
          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700 transition active:scale-[0.98] dark:bg-slate-800 dark:text-slate-300"
          >
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
}
