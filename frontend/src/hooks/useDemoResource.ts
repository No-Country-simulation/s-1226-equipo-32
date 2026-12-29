"use client";

import { useCallback, useEffect, useState } from "react";

export type DemoEstado = "ok" | "error" | "vacio";

/**
 * Hook puente mientras docs/openapi.yaml está vacío.
 * Devuelve la misma forma que un hook generado por RTK Query
 * ({ data, isLoading, isError, refetch }) para que cambiar a la API real
 * sea reemplazar una sola línea en cada página, sin modificar el JSX.
 *
 * Para probar los estados obligatorios del diseño:
 *   ?estado=error  → muestra ErrorState con botón Reintentar
 *   ?estado=vacio  → muestra EmptyState con CTA
 */
export function useDemoResource<T>(data: T, delayMs = 350) {
  const [estado, setEstado] = useState<DemoEstado>("ok");
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [result, setResult] = useState<T | null>(null);
  const [intentos, setIntentos] = useState(0);

  // El efecto solo programa el temporizador; los setState ocurren en el callback,
  // nunca de forma síncrona durante el render ni al montar el efecto.
  useEffect(() => {
    const timer = setTimeout(() => {
      const param =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("estado")
          : null;
      const modo: DemoEstado = param === "error" || param === "vacio" ? param : "ok";

      setEstado(modo);
      setIsError(modo === "error");
      setResult(modo === "ok" ? data : null);
      setIsLoading(false);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [data, delayMs, intentos]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    setIsError(false);
    setIntentos((n) => n + 1);
  }, []);

  return { data: result, isLoading, isError, estado, refetch };
}
