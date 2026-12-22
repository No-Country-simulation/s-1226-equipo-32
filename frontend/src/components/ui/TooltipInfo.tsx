"use client";

import { HelpCircle } from "lucide-react";

/**
 * Botón "?" de micro-educación para términos financieros.
 * Se abre al hacer hover o focus (teclado) y usa title como respaldo nativo.
 */
export function TooltipInfo({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-label={`Explicación: ${text}`}
        title={text}
        className="size-6 rounded-full bg-surface text-ink-subtle hover:text-brand flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-help"
      >
        <HelpCircle className="size-4" aria-hidden="true" />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 bottom-full z-20 mb-sm w-56 rounded-md border border-line bg-card p-md text-body-md text-ink-muted shadow-card opacity-0 transition-opacity duration-state-change group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
