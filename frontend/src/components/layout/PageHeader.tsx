import type { ReactNode } from "react";

/** Encabezado común de las páginas: título H1, subtítulo y controles a la derecha. */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
      <div>
        <h1 className="text-h1 font-bold text-ink">{title}</h1>
        <p className="text-body-md text-ink-muted">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-md">{actions}</div> : null}
    </header>
  );
}
