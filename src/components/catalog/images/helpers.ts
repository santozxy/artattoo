export function getTileSpanClasses(index: number, total: number) {
  if (total === 1) {
    return "col-span-2 row-span-3 sm:col-span-6 sm:row-span-4";
  }

  if (total === 2) {
    return index === 0
      ? "col-span-2 row-span-2 sm:col-span-4 sm:row-span-3"
      : "col-span-2 row-span-2 sm:col-span-2 sm:row-span-3";
  }

  // Para galerias maiores, reduzimos spans para evitar crescimento excessivo.
  if (total > 10) {
    return index === 0
      ? "col-span-2 row-span-2 sm:col-span-4 sm:row-span-3"
      : "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2";
  }

  const pattern = [
    "col-span-2 row-span-2 sm:col-span-3 sm:row-span-3",
    "col-span-1 row-span-1 sm:col-span-3 sm:row-span-1",
    "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2",
    "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2",
    "col-span-2 row-span-1 sm:col-span-2 sm:row-span-1",
    "col-span-2 row-span-2 sm:col-span-4 sm:row-span-2",
  ];

  return pattern[index % pattern.length];
}
