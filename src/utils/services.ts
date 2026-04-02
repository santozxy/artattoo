export enum Service {
  tattoo = "tattoo",
  piercing = "piercing",
  micropigmentation = "micropigmentation",
  removal = "removal",
}

export const serviceLabel = {
  [Service.tattoo]: "Tatuagem",
  [Service.piercing]: "Piercing",
  [Service.micropigmentation]: "Micropigmentação",
  [Service.removal]: "Remoção",
  [""]: "Sem serviço",
};

export const services = [
  { name: serviceLabel[Service.tattoo], id: Service.tattoo },
  { name: serviceLabel[Service.piercing], id: Service.piercing },
  {
    name: serviceLabel[Service.micropigmentation],
    id: Service.micropigmentation,
  },
  { name: serviceLabel[Service.removal], id: Service.removal },
];
