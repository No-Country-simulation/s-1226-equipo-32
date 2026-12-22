import type { Categoria, Horizonte, MetodoPago, Moneda } from "@/types/api";

/** Navegación compartida por el sidebar (desktop) y la barra inferior (mobile). */
export interface NavItem {
  href: string;
  label: string;
  /** Etiqueta corta usada en la navegación inferior de móvil. */
  shortLabel: string;
  icon: "home" | "dashboard" | "editNote" | "checklist" | "receipt" | "trending" | "code";
  /** Si aparece en la barra inferior de 5 posiciones. */
  inMobileNav: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Inicio", shortLabel: "Inicio", icon: "home", inMobileNav: false },
  { href: "/panel", label: "Panel", shortLabel: "Panel", icon: "dashboard", inMobileNav: true },
  { href: "/datos", label: "Mis Datos", shortLabel: "Datos", icon: "editNote", inMobileNav: true },
  {
    href: "/presupuesto",
    label: "Presupuesto y Listas",
    shortLabel: "Metas",
    icon: "checklist",
    inMobileNav: true,
  },
  {
    href: "/movimientos",
    label: "Movimientos",
    shortLabel: "Gastos",
    icon: "receipt",
    inMobileNav: true,
  },
  {
    href: "/evolucion",
    label: "Evolución",
    shortLabel: "Evolución",
    icon: "trending",
    inMobileNav: true,
  },
  {
    href: "/json",
    label: "Resultado JSON",
    shortLabel: "JSON",
    icon: "code",
    inMobileNav: false,
  },
];

export const MONEDAS: { value: Moneda; label: string }[] = [
  { value: "NIO", label: "NIO C$" },
  { value: "USD", label: "USD $" },
];

export const HORIZONTES: Horizonte[] = ["Diario", "Semanal", "Quincenal", "Mensual"];

export const METODOS_PAGO: MetodoPago[] = ["Débito", "Efectivo", "Crédito", "Transferencia"];

/** Paleta de gráficas definida en el sistema de diseño. */
export const CHART_COLORS = [
  "var(--app-chart-teal)",
  "var(--app-chart-mint)",
  "var(--app-chart-amber)",
  "var(--app-chart-indigo)",
  "var(--app-chart-orange)",
  "var(--app-chart-slate)",
];

export const CATEGORIA_COLOR: Partial<Record<Categoria, string>> = {
  Vivienda: "var(--app-chart-teal)",
  Alimentación: "var(--app-chart-mint)",
  Transporte: "var(--app-chart-amber)",
  Suscripciones: "var(--app-chart-indigo)",
  Entretenimiento: "var(--app-chart-orange)",
};

/** Tasa de referencia usada solo para la vista previa de la demo (NIO por USD). */
export const TASA_CAMBIO_DEMO = 36.62;

export const USUARIO_DEMO = {
  userId: "usr_valeria_mendoza",
  nombre: "Valeria Mendoza",
  iniciales: "VM",
  correo: "valeria@quantia.app",
};
