/** Tags usados por RTK Query para invalidar caché entre endpoints relacionados. */
export const TAG_TYPES = [
  "Analisis",
  "Movimientos",
  "Presupuesto",
  "Deudas",
  "Listas",
  "Recibos",
  "Evolucion",
] as const;

export type ApiTag = (typeof TAG_TYPES)[number];
