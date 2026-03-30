export const colorsMonth = [
  "#92a9c6", // Jan - Azul acinzentado
  "#a890be", // Fev - Lilás acinzentado
  "#c495af", // Mar - Rosa acinzentado
  "#c89696", // Abr - Vermelho acinzentado
  "#c2ab94", // Mai - Laranja acinzentado
  "#c9c899", // Jun - Amarelo acinzentado
  "#b3cd9a", // Jul - Verde claro acinzentado
  "#96c8ae", // Ago - Verde-água acinzentado
  "#92c5c5", // Set - Ciano acinzentado
  "#95aec9", // Out - Azul claro acinzentado
  "#9696c3", // Nov - Azul-violeta acinzentado
  "#ad95c8", // Dez - Violeta acinzentado
];

export const colors = [
  
  // Orange / Amber (core do tema)
  "#f97316", // orange-500 (base)
  "#fb923c", // orange-400
  "#ea580c", // orange-600
  "#fdba74", // orange-300
  "#c2410c", // orange-700

  // Amber / Gold
  "#f59e0b", // amber-500
  "#fbbf24", // amber-400
  "#d97706", // amber-600
  "#fde68a", // amber-200
  // Warm stone / neutral (funciona em light e dark)
  "#78716c", // stone-500
  "#57534e", // stone-600
  "#a8a29e", // stone-400
  "#d6d3d1", // stone-300
  "#44403c", // stone-700
  // Dark mode friendly (contraste forte)
  "#292524", // stone-800
  "#1c1917", // stone-900
  "#3f3f46", // zinc-700 (neutro quente)
  "#52525b", // zinc-600
  // Highlight suave (fatias claras)
  "#fff7ed", // orange-50
  "#ffedd5", // orange-100
  // Original zinc colors
  // Original gray colors
  "#71717a", // zinc-500
  "#52525b", // zinc-600
  "#3f3f46", // zinc-700
  "#27272a", // zinc-800
  "#18181b", // zinc-900
  "#a1a1aa", // zinc-400
  "#d4d4d8", // zinc-300
  // Additional zinc shades
  "#e4e4e7", // zinc-200
  "#f4f4f5", // zinc-100
  "#fafafa", // zinc-50
  "#3f3f46", // zinc-700
  "#27272a", // zinc-800
  "#6b7280", // gray-500
  "#4b5563", // gray-600
  "#374151", // gray-700
  "#1f2937", // gray-800
  "#111827", // gray-900
  "#9ca3af", // gray-400
  "#d1d5db", // gray-300

  // Additional gray shades
  "#e5e7eb", // gray-200
  "#f3f4f6", // gray-100
  "#f9fafb", // gray-50
  "#4b5563", // gray-600
  "#374151", // gray-700

  // Slate colors
  "#64748b", // slate-500
  "#475569", // slate-600
  "#334155", // slate-700
  "#1e293b", // slate-800
  "#0f172a", // slate-900
  "#94a3b8", // slate-400
  "#cbd5e1", // slate-300
  "#e2e8f0", // slate-200

  // Stone colors
  "#78716c", // stone-500
  "#57534e", // stone-600
  "#44403c", // stone-700
  "#292524", // stone-800
  "#1c1917", // stone-900
  "#a8a29e", // stone-400
  "#d6d3d1", // stone-300

  // Neutral colors
  "#737373", // neutral-500
  "#525252", // neutral-600
  "#404040", // neutral-700
  "#262626", // neutral-800
  "#171717", // neutral-900
  "#a3a3a3", // neutral-400
  "#d4d4d4", // neutral-300

  // Custom variations
  "#646464", // custom gray
  "#5a5a5a", // custom gray
  "#4f4f4f", // custom gray
  "#707070", // custom gray
  "#606060", // custom gray
  "#555555", // custom gray
  "#666666", // custom gray
  "#777777", // custom gray
  "#888888", // custom gray
  "#999999", // custom gray
  "#aaaaaa", // custom gray
  "#bbbbbb", // custom gray
  "#cccccc", // custom gray
  "#6d6d6d", // custom gray
  "#7c7c7c", // custom gray
  "#8a8a8a", // custom gray
  "#484848", // custom gray
  "#3a3a3a", // custom gray
  "#2d2d2d", // custom gray
  "#5d5d5d", // custom gray
];

export interface CatalogNamedColorOption {
  id: string;
  name: string;
  searchTerms?: string;
}

export const catalogNamedColorOptions: CatalogNamedColorOption[] = [
  { id: "#B98A06", name: "Dourado", searchTerms: "ouro amarelo premium" },
  { id: "#F59E0B", name: "Ambar", searchTerms: "laranja dourado" },
  { id: "#F97316", name: "Laranja vibrante", searchTerms: "orange" },
  { id: "#EA580C", name: "Laranja queimado", searchTerms: "terracota" },
  { id: "#EF4444", name: "Vermelho vivo", searchTerms: "red" },
  { id: "#B91C1C", name: "Vermelho vinho", searchTerms: "bordo" },
  { id: "#EC4899", name: "Rosa pink", searchTerms: "pink" },
  { id: "#FF1493", name: "Rosa choque", searchTerms: "rosa shock neon" },
  { id: "#FF69B4", name: "Rosa chiclete", searchTerms: "pink claro" },
  { id: "#D946EF", name: "Magenta", searchTerms: "fucsia" },
  { id: "#A855F7", name: "Roxo vibrante", searchTerms: "purple" },
  { id: "#7C3AED", name: "Violeta intenso", searchTerms: "violet" },
  { id: "#6366F1", name: "Indigo", searchTerms: "anil" },
  { id: "#3B82F6", name: "Azul royal", searchTerms: "azul forte" },
  { id: "#00F5FF", name: "Azul neon", searchTerms: "neon ciano" },
  { id: "#0EA5E9", name: "Azul ceu", searchTerms: "sky" },
  { id: "#06B6D4", name: "Ciano", searchTerms: "cyan" },
  { id: "#14B8A6", name: "Turquesa", searchTerms: "aqua" },
  { id: "#10B981", name: "Verde esmeralda", searchTerms: "emerald" },
  { id: "#22C55E", name: "Verde vivo", searchTerms: "green" },
  { id: "#39FF14", name: "Verde neon", searchTerms: "lime neon" },
  { id: "#84CC16", name: "Verde lima", searchTerms: "lime" },
  { id: "#FACC15", name: "Amarelo sol", searchTerms: "yellow" },
  { id: "#EAB308", name: "Amarelo ouro", searchTerms: "gold" },
  { id: "#FFFFFF", name: "Branco", searchTerms: "white" },
  { id: "#F4F4F5", name: "Cinza claro", searchTerms: "light gray" },
  { id: "#A1A1AA", name: "Cinza medio", searchTerms: "gray" },
  { id: "#52525B", name: "Cinza grafite", searchTerms: "grafite escuro" },
  { id: "#171717", name: "Preto", searchTerms: "black" },
  { id: "#1E293B", name: "Azul noturno", searchTerms: "navy" },
  { id: "#7C2D12", name: "Marrom terracota", searchTerms: "marrom" },
  { id: "#F5F5DC", name: "Bege", searchTerms: "nude creme" },
].map((color) => ({
  ...color,
  id: color.id.toUpperCase(),
}));
