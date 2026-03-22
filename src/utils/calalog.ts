export const DEFAULT_CATALOG_PRIMARY_COLOR = "#B98A06"; // Mantido para evitar breaking change, mas não deve ser usado diretamente. Use a função normalizeHexColor para garantir que a cor seja válida e formatada corretamente.

export function normalizeHexColor(color?: string | null) {
  if (!color) return null;
  return /^#[0-9A-Fa-f]{6}$/.test(color) ? color.toUpperCase() : null;
}

export const getStyleForCatalogColor = (color?: string | null) => {
  const normalizedColor =
    normalizeHexColor(color) || DEFAULT_CATALOG_PRIMARY_COLOR;
  return {
    "--primary": normalizedColor,
    "--ring": normalizedColor,
  } as React.CSSProperties;
};
