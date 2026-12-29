import { quantiaApi } from "@/store/api/quantiaApi";
import type { AnalisisFinanciero, EvolucionResponse, Moneda, Horizonte } from "@/types/api";

export interface AnalisisRequest {
  ingreso_mensual: number;
  moneda: Moneda;
  tasa_cambio: number;
  nivel_endeudamiento: string;
  frecuencia_ahorro: string;
  transacciones: unknown[];
}

/**
 * Endpoints de diagnóstico (contrato tomado de docs/arquitectura-flujo.md §3).
 * Las páginas hoy consumen DEMO_* vía useDemoResource; al conectar el backend
 * basta reemplazar ese hook por useGetAnalisisQuery / useEvolucionQuery.
 */
export const analisisApi = quantiaApi.injectEndpoints({
  endpoints: (builder) => ({
    analisisFinanciero: builder.mutation<AnalisisFinanciero, AnalisisRequest>({
      query: (body) => ({ url: "/api/v1/analisis-financiero", method: "POST", body }),
      invalidatesTags: ["Analisis", "Movimientos", "Evolucion"],
    }),
    evolucion: builder.query<EvolucionResponse, { horizonte?: Horizonte; moneda?: Moneda }>({
      query: (params) => ({ url: "/api/v1/evolucion", params }),
      providesTags: ["Evolucion"],
    }),
  }),
});

export const { useAnalisisFinancieroMutation, useEvolucionQuery } = analisisApi;
