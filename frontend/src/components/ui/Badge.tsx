import type { ReactNode } from "react";

export type BadgeTone =
  | "brand"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "neutral";

const TONES: Record<BadgeTone, string> = {
  brand: "bg-brand-soft text-brand",
  accent: "bg-accent-soft text-accent-ink",
  success: "bg-success-soft text-success-ink",
  warning: "bg-warning-soft text-warning-ink",
  danger: "bg-danger-soft text-danger-ink",
  neutral: "bg-subtle text-ink-muted",
};

/**
 * Pill de estado o categoría. Siempre incluye texto (no depende solo del color)
 * para cumplir el criterio de accesibilidad del sistema de diseño.
 */
export function Badge({
  tone = "neutral",
  icon,
  children,
  className = "",
}: {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-xs px-md py-xs rounded-full font-semibold text-label-sm whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
