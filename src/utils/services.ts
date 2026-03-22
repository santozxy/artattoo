

export enum ServiceType {
  tattoo = "tattoo",
  piercing = "piercing",
  micropigmentation = "micropigmentation",
  removal = "removal",
}

export const serviceLabel = {
  [ServiceType.tattoo]: "Tatuagem",
  [ServiceType.piercing]: "Piercing",
  [ServiceType.micropigmentation]: "Micropigmentação",
  [ServiceType.removal]: "Remoção",
};

export const servicesTypes = [
  { name: serviceLabel[ServiceType.tattoo], id: ServiceType.tattoo },
  { name: serviceLabel[ServiceType.piercing], id: ServiceType.piercing },
  {
    name: serviceLabel[ServiceType.micropigmentation],
    id: ServiceType.micropigmentation,
  },
  { name: serviceLabel[ServiceType.removal], id: ServiceType.removal },
];
