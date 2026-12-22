import type { PresupuestoCategoria } from "@/types/api";
import { CATEGORIA_COLOR, CHART_COLORS } from "@/lib/constants";
import { formatMoneyShort } from "@/lib/currency";
import type { Moneda } from "@/types/api";

/**
 * Comparativa "Presupuestado vs. Gastado real" por categoría.
 * Las barras se normalizan contra el mayor valor del conjunto para que
 * cualquier monto de la API se visualice con la misma escala relativa.
 */
export function BudgetComparison({
  rows,
  moneda,
  tasaCambio,
}: {
  rows: PresupuestoCategoria[];
  moneda: Moneda;
  tasaCambio: number;
}) {
  const max = Math.max(1, ...rows.flatMap((row) => [row.presupuestado, row.gastado]));
  const money = (value: number) => formatMoneyShort(value, moneda, tasaCambio);

  return (
    <div className="flex flex-col gap-lg">
      {/* Leyenda */}
      <div className="flex flex-wrap items-center gap-lg text-label-sm text-ink-muted">
        <span className="inline-flex items-center gap-xs">
          <span className="size-3 rounded-sm bg-outline inline-block" aria-hidden="true" />
          Presupuestado
        </span>
        <span className="inline-flex items-center gap-xs">
          <span className="size-3 rounded-sm bg-chart-teal inline-block" aria-hidden="true" />
          Gastado real
        </span>
      </div>

      {rows.map((row, index) => {
        const excedido = row.gastado > row.presupuestado;
        const color =
          CATEGORIA_COLOR[row.categoria] ?? CHART_COLORS[index % CHART_COLORS.length];
        return (
          <div key={row.categoria} className="grid grid-cols-12 items-center gap-md">
            <span className="col-span-3 text-body-md text-ink">{row.categoria}</span>
            <div className="col-span-7 flex flex-col gap-xs">
              <div
                className="h-3 bg-outline rounded-full"
                style={{ width: `${(row.presupuestado / max) * 100}%` }}
                title={`Presupuestado: ${money(row.presupuestado)}`}
              />
              <div
                className="h-3 rounded-full"
                style={{
                  width: `${(row.gastado / max) * 100}%`,
                  backgroundColor: excedido ? "var(--app-chart-orange)" : color,
                }}
                title={`Gastado: ${money(row.gastado)}`}
              />
            </div>
            <span
              className={`col-span-2 text-right text-label-sm tabular-nums ${
                excedido ? "text-danger font-semibold" : "text-ink-muted"
              }`}
            >
              {money(row.gastado)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
