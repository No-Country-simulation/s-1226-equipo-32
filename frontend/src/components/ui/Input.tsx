import type { InputHTMLAttributes, ReactNode } from "react";
import { TooltipInfo } from "./TooltipInfo";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
  /** Explicación educativa mostrada como tooltip "?" junto a la etiqueta. */
  tooltip?: string;
  icon?: ReactNode;
};

/** Campo de formulario accesible (44px de altura, foco visible y error en texto). */
export function Input({
  label,
  hint,
  error,
  tooltip,
  icon,
  id,
  className = "",
  ...props
}: InputProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const errorId = `${fieldId}-error`;

  return (
    <div className="flex flex-col gap-xs">
      <label htmlFor={fieldId} className="inline-flex items-center gap-xs text-label-lg text-ink">
        {label}
        {tooltip ? <TooltipInfo text={tooltip} /> : null}
      </label>
      <div className="relative flex items-center">
        {icon ? (
          <span className="absolute left-md text-ink-subtle pointer-events-none" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <input
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`w-full min-h-[44px] rounded-control bg-card border px-md text-body-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-brand transition-colors duration-state-change ${
            icon ? "pl-10" : ""
          } ${error ? "border-danger" : "border-outline"} ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p id={errorId} className="text-label-sm text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p className="text-label-sm text-ink-subtle">{hint}</p>
      ) : null}
    </div>
  );
}
