import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";
import { Card } from "./Card";

/**
 * Estado de error de API en lenguaje humano (sin trazas técnicas).
 * Siempre ofrece la acción "Reintentar" según el DESIGN.md.
 */
export function ErrorState({
  title = "No pudimos cargar tu información",
  message = "Ocurrió un problema al consultar el servidor. Intenta nuevamente en unos segundos.",
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <Card role="alert" className="items-center text-center gap-md py-3xl">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-danger-soft text-danger-ink">
        <AlertCircle className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-h3 font-semibold text-ink">{title}</h2>
      <p className="text-body-md text-ink-muted max-w-md">{message}</p>
      {onRetry ? (
        <Button variant="secondary" icon={<RefreshCw className="size-4" />} onClick={onRetry}>
          Reintentar
        </Button>
      ) : null}
    </Card>
  );
}

/** Estado vacío con ilustración simple y CTA directo. */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <Card className="items-center text-center gap-md py-3xl">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-tint text-brand">
        <Inbox className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-h3 font-semibold text-ink">{title}</h2>
      <p className="text-body-md text-ink-muted max-w-md">{description}</p>
      {action}
    </Card>
  );
}
