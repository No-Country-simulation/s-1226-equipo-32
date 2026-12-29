import type { HTMLAttributes, ReactNode } from "react";

/** Tarjeta base: superficie blanca, borde sutil y elevación mínima del DESIGN.md. */
export function Card({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return (
    <section
      className={`bg-card border border-line rounded-card p-xl shadow-card ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

/** Encabezado estándar de tarjeta (título + descripción + acción opcional). */
export function CardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-md">
      <div className="flex flex-col gap-xs">
        <h2 className="text-h3 font-semibold text-ink">{title}</h2>
        {description ? <p className="text-body-md text-ink-muted">{description}</p> : null}
      </div>
      {action}
    </header>
  );
}
