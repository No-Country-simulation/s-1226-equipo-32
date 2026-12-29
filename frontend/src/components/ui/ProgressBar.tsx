import type { ReactNode } from "react";

export type ProgressTone = "brand" | "warning" | "danger";

const FILL: Record<ProgressTone, string> = {
  brand: "bg-brand",
  warning: "bg-warning",
  danger: "bg-danger",
};

/**
 * Barra de progreso horizontal reutilizable (topes de presupuesto, comparativa).
 * El ancho se limita a 100% y el color comunica el estado junto con una etiqueta de texto.
 */
export function ProgressBar({
  percent,
  tone = "brand",
  height = "h-2.5",
  className = "",
}: {
  percent: number;
  tone?: ProgressTone;
  height?: string;
  className?: string;
}) {
  const width = Math.max(0, Math.min(100, percent));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full ${height} bg-line rounded-full overflow-hidden ${className}`}
    >
      <div
        className={`h-full ${FILL[tone]} rounded-full transition-[width] duration-surface-enter`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

/** Fila completa de presupuesto: nombre, badge, montos y barra. */
export function BudgetRow({
  icon,
  label,
  spent,
  budget,
  percent,
  tone,
  status,
  money,
}: {
  icon?: ReactNode;
  label: string;
  spent: number;
  budget: number;
  percent: number;
  tone: ProgressTone;
  status: string;
  money: (amount: number) => string;
}) {
  return (
    <div className="flex flex-col gap-sm p-lg rounded-inner bg-surface border border-line">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          {icon ? <span className="text-brand" aria-hidden="true">{icon}</span> : null}
          <span className="text-title-lg text-ink">{label}</span>
          <span
            className={`px-md py-xs rounded-full text-label-sm font-semibold ${
              tone === "danger"
                ? "bg-danger-soft text-danger-ink"
                : tone === "warning"
                  ? "bg-warning-soft text-warning-ink"
                  : "bg-success-soft text-success-ink"
            }`}
          >
            {status}
          </span>
        </div>
        <span className="text-body-md text-ink tabular-nums">
          <strong>{money(spent)}</strong> / {money(budget)}
        </span>
      </div>
      <ProgressBar percent={percent} tone={tone} />
    </div>
  );
}
