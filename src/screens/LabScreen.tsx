import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Play,
  Save,
  RotateCcw,
  Sparkles,
  Image as ImageIcon,
  type LucideIcon,
} from "lucide-react";
import { aiTools, toolById, type AiTool, type AiToolId } from "../data/aiTools";
import { useApp } from "../state/app";
import { useCredits } from "../state/credits";

type Phase = "tools" | "edit" | "processing" | "result";

export function LabScreen() {
  const { selectedPhoto, setSelectedPhoto, pendingToolId, setPendingToolId } =
    useApp();
  const [activeTool, setActiveTool] = useState<AiTool | null>(null);
  const [phase, setPhase] = useState<Phase>("tools");

  // Pick up a tool preselected from elsewhere (e.g. gallery "Mejorar con IA")
  useEffect(() => {
    if (pendingToolId) {
      const t = toolById(pendingToolId as AiToolId);
      setActiveTool(t);
      setPhase("edit");
      setPendingToolId(null);
    }
  }, [pendingToolId, setPendingToolId]);

  const openTool = (t: AiTool) => {
    setActiveTool(t);
    setPhase("edit");
  };

  const closeEdit = () => {
    setActiveTool(null);
    setPhase("tools");
  };

  if (phase === "tools" || !activeTool || !selectedPhoto) {
    return <ToolsView onOpen={openTool} />;
  }

  return (
    <EditView
      tool={activeTool}
      photo={selectedPhoto}
      phase={phase}
      setPhase={setPhase}
      onBack={closeEdit}
      onClearPhoto={() => setSelectedPhoto(null)}
    />
  );
}

function ToolsView({ onOpen }: { onOpen: (t: AiTool) => void }) {
  const { selectedPhoto, setSelectedPhoto } = useApp();
  return (
    <div className="px-4 pb-24 pt-3">
      {/* Selected photo strip */}
      <div className="mb-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/60">
        {selectedPhoto ? (
          <>
            <img
              src={selectedPhoto.thumb}
              alt={selectedPhoto.alt}
              className="h-14 w-14 rounded-xl object-cover ring-1 ring-cyan-500/30"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                {selectedPhoto.alt}
              </p>
              <p className="text-xs text-cyan-600 dark:text-cyan-400">Foto lista para editar</p>
            </div>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="text-xs text-slate-500 dark:text-slate-500"
            >
              Quitar
            </button>
          </>
        ) : (
          <>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
              <ImageIcon size={22} className="text-slate-400 dark:text-slate-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Sin foto seleccionada
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Abre la Galería y toca "Mejorar con IA"
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={16} className="text-cyan-400" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Herramientas IA
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {aiTools.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => onOpen(t)}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 text-left transition active:scale-[0.99] dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/40"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${t.accent} blur-2xl`}
              />
              <div className="relative flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 ring-1 ring-cyan-400/20">
                  <Icon size={26} className="text-cyan-300" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-base font-semibold text-slate-900 dark:text-white">
                      {t.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {t.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-600 dark:text-cyan-300">
                      {t.cost} créditos
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-500">{t.tagline}</span>
                  </div>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-500 transition group-active:scale-90 dark:text-cyan-400">
                  <Play size={16} className="translate-x-px" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EditView({
  tool,
  photo,
  phase,
  setPhase,
  onBack,
  onClearPhoto,
}: {
  tool: AiTool;
  photo: NonNullable<ReturnType<typeof useApp>["selectedPhoto"]>;
  phase: Phase;
  setPhase: (p: Phase) => void;
  onBack: () => void;
  onClearPhoto: () => void;
}) {
  const { spendCredits, hasEnough } = useCredits();
  const [sliderPos, setSliderPos] = useState(50);
  const [showInsufficient, setShowInsufficient] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleProcess = () => {
    if (!hasEnough(tool.cost)) {
      setShowInsufficient(true);
      return;
    }
    if (!spendCredits(tool.cost)) {
      setShowInsufficient(true);
      return;
    }
    setPhase("processing");
    setTimeout(() => setPhase("result"), 3200);
  };

  const reset = () => {
    setPhase("edit");
    setSliderPos(50);
  };

  const saveAndExit = () => {
    onClearPhoto();
    onBack();
  };

  return (
    <div className="flex flex-col pb-24 pt-3">
      <div className="flex items-center gap-3 px-4">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <tool.icon size={18} className="text-cyan-500 dark:text-cyan-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{tool.name}</h2>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="relative mx-4 mt-4 aspect-square overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
      >
        {phase === "processing" ? (
          <ProcessingOverlay tool={tool} />
        ) : (
          <>
            {/* After (full) */}
            <img
              src={photo.url}
              alt="after"
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                filter:
                  phase === "result"
                    ? "saturate(1.35) contrast(1.15) brightness(1.05) sharpness(1)"
                    : "none",
              }}
            />
            {/* Before (clipped) */}
            {phase === "result" && (
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={photo.url}
                  alt="before"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    width: containerRef.current?.clientWidth
                      ? `${containerRef.current.clientWidth}px`
                      : "100%",
                    filter: "saturate(0.7) contrast(0.9) brightness(0.85)",
                  }}
                />
                <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-semibold text-slate-200 backdrop-blur-sm">
                  ANTES
                </span>
              </div>
            )}
            {phase === "result" && (
              <span className="absolute right-3 top-3 rounded-md bg-cyan-500/80 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                DESPUÉS
              </span>
            )}

            {/* Slider handle */}
            {phase === "result" && (
              <>
                <div
                  className="absolute inset-y-0 z-10 w-0.5 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                  style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950 text-cyan-300 shadow-lg">
                    <span className="text-xs font-bold">↔</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="nova-range absolute inset-0 z-20 h-full w-full opacity-0"
                />
              </>
            )}

            {phase === "edit" && (
              <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-semibold text-slate-200 backdrop-blur-sm">
                ORIGINAL
              </span>
            )}
          </>
        )}
      </div>

      {/* Controls */}
      <div className="px-4 pt-4">
        {phase === "edit" && (
          <button
            onClick={handleProcess}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 py-4 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition active:scale-[0.98]"
          >
            <Sparkles size={18} />
            Procesar con IA · {tool.cost} créditos
          </button>
        )}

        {phase === "processing" && (
          <p className="text-center text-sm text-cyan-600 dark:text-cyan-300">
            La IA está trabajando…
          </p>
        )}

        {phase === "result" && (
          <div className="flex flex-col gap-2">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              Arrastra el control para comparar el antes y después
            </p>
            <div className="flex gap-2">
              <button
                onClick={reset}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw size={18} />
              </button>
              <button
                onClick={saveAndExit}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition active:scale-[0.98]"
              >
                <Save size={18} />
                Guardar resultado
              </button>
            </div>
          </div>
        )}
      </div>

      {showInsufficient && (
        <InsufficientInline onClose={() => setShowInsufficient(false)} />
      )}
    </div>
  );
}

function ProcessingOverlay({ tool }: { tool: AiTool }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-slate-950/60 backdrop-blur-sm dark:bg-slate-950/60">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-500/20 border-t-cyan-400" />
        <div className="absolute inset-2 animate-pulse-glow rounded-full bg-cyan-500/10" />
        <tool.icon size={28} className="text-cyan-300" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-white">
          La IA está trabajando…
        </p>
        <p className="mt-1 text-xs text-slate-400">{tool.tagline}</p>
      </div>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
      </div>
    </div>
  );
}

function InsufficientInline({ onClose }: { onClose: () => void }) {
  // Lightweight inline prompt; the full modal is handled at app level too.
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative w-full max-w-sm animate-slide-up rounded-3xl border border-cyan-500/20 bg-white p-6 text-center shadow-2xl dark:bg-slate-900">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-2xl">
          ⚠️
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Créditos Insuficientes</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Mira un anuncio rápido para recargar y seguir creando.
        </p>
        <button
          onClick={onClose}
          className="mt-4 w-full rounded-2xl bg-slate-100 py-3 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}

// keep LucideIcon import used (for type compat)
export type { LucideIcon };
