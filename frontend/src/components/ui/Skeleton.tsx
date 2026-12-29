import type { HTMLAttributes } from "react";

/** Bloque genérico con animación shimmer; imita la forma del contenido real. */
export function Skeleton({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`skeleton-shimmer rounded-control ${className}`} aria-hidden="true" {...props} />;
}

/** Esqueleto de una tarjeta KPI (etiqueta + valor + nota). */
export function SkeletonKpiCard() {
  return (
    <div className="bg-card border border-line rounded-card p-lg flex flex-col gap-md">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-6 rounded-full" />
      </div>
      <Skeleton className="h-7 w-32" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}

/** Esqueleto de tarjeta grande con título y varias líneas de contenido. */
export function SkeletonCard({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return (
    <div className={`bg-card border border-line rounded-card p-xl flex flex-col gap-lg ${className}`}>
      <Skeleton className="h-6 w-1/2" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  );
}

/** Esqueleto de tabla: encabezado + filas de celdas. */
export function SkeletonTable({ rows = 5, columns = 5 }: { rows?: number; columns?: number }) {
  return (
    <div className="bg-card border border-line rounded-card overflow-hidden">
      <div className="bg-subtle border-b border-line p-lg grid gap-md" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-20" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="border-b border-line last:border-0 p-lg grid gap-md"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, c) => (
            <Skeleton key={c} className="h-4 w-full" />
          ))}
        </div>
      ))}
    </div>
  );
}
