import {
  Sparkles,
  Eraser,
  Scissors,
  Maximize2,
  Wand2,
  type LucideIcon,
} from "lucide-react";

export type AiToolId =
  | "super-resolution"
  | "magic-eraser"
  | "remove-bg"
  | "outpaint"
  | "ai-filters";

export type AiTool = {
  id: AiToolId;
  name: string;
  description: string;
  cost: number;
  icon: LucideIcon;
  tagline: string;
  accent: string;
};

export const aiTools: AiTool[] = [
  {
    id: "super-resolution",
    name: "Superresolución HD",
    description:
      "Multiplica los detalles de tu foto hasta 4K con reconstrucción neuronal.",
    cost: 10,
    icon: Sparkles,
    tagline: "Nitidez extrema",
    accent: "from-cyan-500/20 to-blue-500/10",
  },
  {
    id: "magic-eraser",
    name: "Borrador Mágico de Objetos",
    description: "Elimina personas, cables o cualquier elemento no deseado.",
    cost: 5,
    icon: Eraser,
    tagline: "Limpia tu escena",
    accent: "from-cyan-400/20 to-teal-500/10",
  },
  {
    id: "remove-bg",
    name: "Eliminar Fondo",
    description: "Recorta el sujeto con precisión de píxel y fondo transparente.",
    cost: 5,
    icon: Scissors,
    tagline: "Recorte perfecto",
    accent: "from-teal-400/20 to-cyan-500/10",
  },
  {
    id: "outpaint",
    name: "Expansión de Paisaje",
    description: "Amplía el encuadre generando el entorno coherente (Outpainting).",
    cost: 5,
    icon: Maximize2,
    tagline: "Más allá del marco",
    accent: "from-sky-400/20 to-cyan-500/10",
  },
  {
    id: "ai-filters",
    name: "Filtros de Estilos IA",
    description: "Convierte tu foto en avatar artístico con estilos de pintura.",
    cost: 5,
    icon: Wand2,
    tagline: "Arte instantáneo",
    accent: "from-emerald-400/20 to-cyan-500/10",
  },
];

export const toolById = (id: AiToolId): AiTool =>
  aiTools.find((t) => t.id === id)!;
