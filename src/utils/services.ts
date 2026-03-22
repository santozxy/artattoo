

export enum Service {
  Tattoo = "tattoo",
  Piercing = "piercing",
  Micropigmentation = "micropigmentation",
  Removal = "removal",
}

export const serviceLabel = {
  [Service.Tattoo]: "Tatuagem",
  [Service.Piercing]: "Piercing",
  [Service.Micropigmentation]: "Micropigmentação",
  [Service.Removal]: "Remoção",
};

export const services = [
  { name: serviceLabel[Service.Tattoo], id: Service.Tattoo },
  { name: serviceLabel[Service.Piercing], id: Service.Piercing },
  {
    name: serviceLabel[Service.Micropigmentation],
    id: Service.Micropigmentation,
  },
  { name: serviceLabel[Service.Removal], id: Service.Removal },
];
