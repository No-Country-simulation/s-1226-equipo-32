import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/store";
import { TAG_TYPES } from "./tags";

/**
 * API base de Quantia (RTK Query).
 * Todas las llamadas al backend en OCI pasan por acá: el frontend nunca calcula
 * reglas financieras ni clasificaciones en el navegador.
 *
 * El JWT se adjunta desde el store en memoria (sin localStorage), según la
 * arquitectura documentada en /docs/arquitectura-flujo.md.
 */
export const quantiaApi = createApi({
  reducerPath: "quantiaApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [...TAG_TYPES],
  // Los endpoints se declaran por módulo e inyectan con quantiaApi.injectEndpoints
  endpoints: () => ({}),
});
