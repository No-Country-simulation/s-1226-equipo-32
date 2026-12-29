import Link from "next/link";
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";

/** Estilos compartidos por Button y ButtonLink (altura mínima 44px, foco visible). */
const BASE =
  "inline-flex items-center justify-center gap-sm min-h-[44px] px-lg rounded-control font-semibold text-label transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-60 disabled:cursor-not-allowed";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-card hover:bg-brand-hover",
  secondary: "bg-card text-brand border border-outline hover:bg-brand-tint",
  tertiary: "text-ink-muted hover:bg-subtle hover:text-ink",
  danger: "bg-danger-soft text-danger-ink hover:opacity-90",
};

interface CommonProps {
  variant?: ButtonVariant;
  loading?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

/** Botón reutilizable con estados de carga y soporte de ícono. */
export function Button({
  variant = "primary",
  loading = false,
  icon,
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps & {
  href: string;
  ariaLabel?: string;
};

/** Variante de Button para navegación entre rutas de Next.js. */
export function ButtonLink({
  variant = "primary",
  icon,
  className = "",
  children,
  href,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <Link href={href} aria-label={ariaLabel} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {icon}
      {children}
    </Link>
  );
}
