/**
 * Medidor semicircular del Puntaje de Salud Financiera (0–100).
 * SVG puro, sin dependencias de gráficas: se usa en el hero de Inicio y en el Panel.
 * El arco mide 301.6 unidades (semicírculo de radio 96); el trazo activo
 * se calcula con stroke-dashoffset para reflejar el puntaje real de la API.
 */
export function SaludGauge({
  score,
  size = "md",
  caption = "Puntaje 0–100",
}: {
  score: number;
  size?: "sm" | "md";
  caption?: string;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const circumference = size === "sm" ? 282.7 : 301.6;
  const offset = circumference * (1 - clamped / 100);
  const viewBox = size === "sm" ? "0 0 220 130" : "0 0 240 135";
  const label = `Medidor de salud financiera: ${clamped} de 100 puntos`;

  return (
    <svg viewBox={viewBox} className="w-full max-w-[260px]" role="img" aria-label={label}>
      {/* Pista */}
      <path
        d={size === "sm" ? "M 20 112 A 90 90 0 0 1 200 112" : "M 24 120 A 96 96 0 0 1 216 120"}
        fill="none"
        className="stroke-outline"
        strokeWidth={size === "sm" ? 16 : 18}
        strokeLinecap="round"
      />
      {/* Progreso animado del puntaje */}
      <path
        d={size === "sm" ? "M 20 112 A 90 90 0 0 1 200 112" : "M 24 120 A 96 96 0 0 1 216 120"}
        fill="none"
        className="stroke-brand transition-[stroke-dashoffset] duration-surface-enter"
        strokeWidth={size === "sm" ? 16 : 18}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
      />
      <text
        x={size === "sm" ? 110 : 120}
        y={size === "sm" ? 96 : 102}
        textAnchor="middle"
        className="fill-ink font-sans font-bold tabular-nums"
        fontSize={size === "sm" ? 38 : 40}
      >
        {clamped}
      </text>
      <text
        x={size === "sm" ? 110 : 120}
        y={size === "sm" ? 118 : 124}
        textAnchor="middle"
        className="fill-ink-subtle font-sans font-medium tabular-nums"
        fontSize={size === "sm" ? 12 : 13}
      >
        {caption}
      </text>
    </svg>
  );
}
