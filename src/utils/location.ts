import { Address } from "@/domains/user/types";

export const haversineDistance = (
  lat1: number | null,
  lon1: number | null,
  lat2: number | null,
  lon2: number | null,
) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const toRad = (value: number | null) => (value ? (value * Math.PI) / 180 : 0);
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const formatAddress = (address?: Address) => {
  if (!address) return "Endereço não disponível";
  const parts = [
    address.street,
    address.number,
    address.neighborhood,
    address.city,
    address.state,
    address.zipCode,
    address.complement,
  ].filter(Boolean);
  return parts.join(", ");
};
