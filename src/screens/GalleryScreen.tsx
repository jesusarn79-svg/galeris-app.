import { useState } from "react";
import { X, Wand2, Download, Share2, Heart } from "lucide-react";
import { photos, type Photo } from "../data/photos";
import { useApp } from "../state/app";

const categories = ["Todo", "Paisaje", "Retrato", "Urbano"] as const;
type Category = (typeof categories)[number];

export function GalleryScreen() {
  const [filter, setFilter] = useState<Category>("Todo");
  const [fullscreen, setFullscreen] = useState<Photo | null>(null);
  const { setSelectedPhoto, setTab } = useApp();

  const list =
    filter === "Todo" ? photos : photos.filter((p) => p.category === filter);

  const enhance = (p: Photo) => {
    setSelectedPhoto(p);
    setTab("lab");
  };

  return (
    <div className="px-4 pb-24 pt-3">
      {/* Filter chips */}
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
              filter === c
                ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25"
                : "bg-white text-slate-500 dark:bg-slate-800/70 dark:text-slate-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-1.5">
        {list.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setFullscreen(p)}
            className={`group relative overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-900 ${
              i % 7 === 0 ? "col-span-2 row-span-2" : ""
            }`}
          >
            <img
              src={p.thumb}
              alt={p.alt}
              loading="lazy"
              className={`w-full object-cover transition duration-300 group-active:scale-95 ${
                i % 7 === 0 ? "aspect-square" : "aspect-square"
              }`}
            />
            <span className="absolute left-1.5 top-1.5 rounded-md bg-black/50 px-1.5 py-0.5 text-[9px] font-medium text-cyan-200 backdrop-blur-sm">
              {p.category}
            </span>
          </button>
        ))}
      </div>

      {fullscreen && (
        <FullscreenView
          photo={fullscreen}
          onClose={() => setFullscreen(null)}
          onEnhance={() => {
            enhance(fullscreen);
            setFullscreen(null);
          }}
        />
      )}
    </div>
  );
}

function FullscreenView({
  photo,
  onClose,
  onEnhance,
}: {
  photo: Photo;
  onClose: () => void;
  onEnhance: () => void;
}) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-black animate-fade-in">
      <div
        className="absolute right-3 top-3 z-10 flex items-center gap-2"
        style={{ top: "calc(env(safe-area-inset-top) + 0.75rem)" }}
      >
        <button
          onClick={() => setLiked((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm"
        >
          <Heart
            size={18}
            className={liked ? "fill-cyan-400 text-cyan-400" : "text-white"}
          />
        </button>
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm"
        >
          <X size={18} className="text-white" />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <img
          src={photo.url}
          alt={photo.alt}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div
        className="flex flex-col gap-3 bg-gradient-to-t from-black via-black/80 to-transparent px-5 pb-6 pt-8"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1.5rem)" }}
      >
        <div>
          <p className="text-sm font-semibold text-white">{photo.alt}</p>
          <p className="text-xs text-slate-400">
            {photo.category} · {photo.width}×{photo.height}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-sm">
            <Download size={18} />
          </button>
          <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-sm">
            <Share2 size={18} />
          </button>
          <button
            onClick={onEnhance}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-sm font-bold text-white shadow-lg shadow-cyan-500/30 transition active:scale-[0.98]"
          >
            <Wand2 size={18} />
            Mejorar con IA
          </button>
        </div>
      </div>
    </div>
  );
}
