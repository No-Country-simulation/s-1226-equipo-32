import type { DistribucionCategoria } from "@/types/api";

const RADIO = 56;
const CIRCUNFERENCIA = 2 * Math.PI * RADIO;

/**
 * Gráfica dona de distribución de gastos construida con círculos SVG.
 * Los `stroke-dashoffset` se calculan de forma pura antes del render
 * a partir de los porcentajes devueltos por la API.
 */
export function ExpenseDonut({ segments }: { segments: DistribucionCategoria[] }) {
  const arcos = segments.reduce<{ items: (DistribucionCategoria & { longitud: number; offset: number })[]; acumulado: number }>(
    (acc, segment) => {
      const longitud = (segment.porcentaje / 100) * CIRCUNFERENCIA;
      return {
        items: [...acc.items, { ...segment, longitud, offset: -acc.acumulado }],
        acumulado: acc.acumulado + longitud,
      };
    },
    { items: [], acumulado: 0 },
  ).items;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-xl my-auto">
      <svg
        viewBox="0 0 160 160"
        className="w-[150px] h-[150px] shrink-0"
        role="img"
        aria-label="Gráfica dona de distribución de gastos por categoría"
      >
        <circle cx="80" cy="80" r={RADIO} fill="none" className="stroke-line" strokeWidth="24" />
        {arcos.map((arco) => (
          <circle
            key={arco.categoria}
            cx="80"
            cy="80"
            r={RADIO}
            fill="none"
            stroke={arco.color}
            strokeWidth="24"
            strokeDasharray={`${arco.longitud} ${CIRCUNFERENCIA}`}
            strokeDashoffset={arco.offset}
            transform="rotate(-90 80 80)"
          />
        ))}
        <text
          x="80"
          y="85"
          textAnchor="middle"
          className="fill-ink font-sans text-body-md font-bold tabular-nums"
        >
          100%
        </text>
      </svg>

      {/* Leyenda con valor numérico (accesible sin depender del color) */}
      <ul className="flex flex-col gap-sm w-full text-body-md">
        {arcos.map((arco) => (
          <li key={arco.categoria} className="flex items-center justify-between gap-sm">
            <span className="flex items-center gap-xs">
              <span
                className="size-3 rounded-full shrink-0"
                style={{ backgroundColor: arco.color }}
                aria-hidden="true"
              />
              {arco.categoria}
            </span>
            <span className="tabular-nums font-semibold">{arco.porcentaje}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
