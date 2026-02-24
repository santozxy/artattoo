export function validateDate(
  value?: string,
  message?: string,
): string | boolean {
  if (!value) return true; // campo opcional

  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = value.match(regex);

  if (!match) return message ?? "Data inválida.";

  const day = Number(match[1]);
  const month = Number(match[2]) - 1;
  const year = Number(match[3]);

  const date = new Date(year, month, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return message ?? "Data inválida.";
  }

  return true;
}
