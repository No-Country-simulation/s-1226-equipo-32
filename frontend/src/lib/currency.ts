import type { Moneda } from "@/types/api";
import { TASA_CAMBIO_DEMO } from "./constants";

/**
 * Formatea un monto en la moneda seleccionada.
 * En la demo, los montos base están en NIO; USD se obtiene con la tasa de cambio.
 * Cuando el backend normalice montos por moneda, este helper se adaptará sin tocar los componentes.
 */
export function formatMoney(
  amountNio: number,
  moneda: Moneda = "NIO",
  tasaCambio: number = TASA_CAMBIO_DEMO,
): string {
  const value = moneda === "USD" ? amountNio / tasaCambio : amountNio;
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return moneda === "USD" ? `$ ${formatted}` : `C$ ${formatted}`;
}

/** Versión compacta para tablas y etiquetas (sin decimales). */
export function formatMoneyShort(
  amountNio: number,
  moneda: Moneda = "NIO",
  tasaCambio: number = TASA_CAMBIO_DEMO,
): string {
  const value = moneda === "USD" ? amountNio / tasaCambio : amountNio;
  const formatted = value.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return moneda === "USD" ? `$ ${formatted}` : `C$ ${formatted}`;
}

export function formatPercent(value: number, decimales = 0): string {
  return `${(value * 100).toFixed(decimales)}%`;
}
