"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  LayoutDashboard,
  House,
  ListChecks,
  LogOut,
  Moon,
  NotebookPen,
  ReceiptText,
  Sun,
  TrendingUp,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTheme } from "@/hooks/useTheme";
import { clearCredentials } from "@/store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { NAV_ITEMS, USUARIO_DEMO, type NavItem } from "@/lib/constants";
import { Logo } from "./Logo";

const ICONS: Record<NavItem["icon"], typeof House> = {
  home: House,
  dashboard: LayoutDashboard,
  editNote: NotebookPen,
  checklist: ListChecks,
  receipt: ReceiptText,
  trending: TrendingUp,
  code: Code2,
};

/**
 * Estructura principal de las rutas autenticadas:
 * - Desktop: sidebar izquierdo plegable (240px ↔ 76px).
 * - Mobile: topbar compacta + navegación inferior fija de 5 posiciones.
 * Lee el usuario activo del store (auth) y cierra sesión limpiando el JWT en memoria.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [collapsed, setCollapsed] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  // La demo usa USUARIO_DEMO mientras no exista la respuesta real de /auth/login.
  const usuario = user ?? USUARIO_DEMO;
  const iniciales = usuario.nombre
    .split(" ")
    .map((parte) => parte[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    dispatch(clearCredentials());
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar desktop */}
      <aside
        className={`hidden md:flex shrink-0 flex-col justify-between border-r border-line bg-card p-lg transition-[width] duration-surface-enter ${
          collapsed ? "w-[76px]" : "w-[240px]"
        }`}
      >
        <div className="flex flex-col gap-xl">
          {/* Marca + botón de plegado */}
          <div className="flex items-center justify-between gap-sm">
            <Logo size={32} showWordmark={!collapsed} />
            {!collapsed ? (
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="Colapsar barra lateral"
                className="size-8 rounded flex items-center justify-center text-ink-muted hover:bg-surface cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
            ) : null}
          </div>

          {/* Navegación principal */}
          <nav aria-label="Menú principal" className="flex flex-col gap-xs">
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-md rounded-control px-md py-md text-body-md transition-colors duration-state-change ${
                    active
                      ? "bg-brand-tint text-brand font-semibold"
                      : "text-ink-muted hover:bg-surface hover:text-ink"
                  } ${collapsed ? "justify-center" : ""}`}
                >
                  {active && collapsed ? (
                    <span className="absolute left-0.5 top-1/2 -translate-y-1/2 size-1.5 h-5 rounded-full bg-brand" />
                  ) : null}
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  {!collapsed ? <span>{item.label}</span> : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Pie del sidebar: tema, contexto de usuario y cerrar sesión */}
        <div className="pt-lg border-t border-line flex flex-col gap-md">
          <button
            type="button"
            onClick={toggleTheme}
            title="Cambiar tema"
            className={`flex items-center gap-sm rounded-control px-md py-sm text-label text-ink-muted hover:bg-surface cursor-pointer ${
              collapsed ? "justify-center" : ""
            }`}
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {!collapsed ? <span>{isDark ? "Tema claro" : "Tema oscuro"}</span> : null}
          </button>

          <div className={`flex items-center gap-md px-sm ${collapsed ? "justify-center" : ""}`}>
            <span className="size-9 rounded-full bg-brand-soft text-brand flex items-center justify-center font-semibold text-label-sm shrink-0">
              {iniciales}
            </span>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="text-label font-semibold text-ink truncate">{usuario.nombre}</p>
                <p className="text-label-sm text-ink-subtle">Multimoneda • NIO/USD</p>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Cerrar sesión"
            className={`flex items-center gap-sm rounded-control px-md py-sm text-label text-ink-muted hover:bg-danger-soft hover:text-danger-ink cursor-pointer ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut className="size-4 shrink-0" />
            {!collapsed ? <span>Cerrar sesión</span> : null}
          </button>

          {collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expandir barra lateral"
              className="size-8 self-center rounded flex items-center justify-center text-ink-muted hover:bg-surface cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          ) : null}
        </div>
      </aside>

      {/* Topbar móvil */}
      <header className="md:hidden sticky top-0 z-30 h-[60px] bg-card border-b border-line px-lg flex items-center justify-between">
        <Logo size={28} />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Cambiar tema"
          className="size-10 rounded flex items-center justify-center text-ink-muted hover:text-brand"
        >
          {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>
      </header>

      {/* Contenido de la ruta */}
      <main className="flex-1 min-w-0 p-lg md:p-2xl pb-5xl md:pb-2xl">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-2xl">{children}</div>
      </main>

      {/* Navegación inferior móvil (5 posiciones del DESIGN.md) */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[64px] bg-card border-t border-line grid grid-cols-5"
      >
        {NAV_ITEMS.filter((item) => item.inMobileNav).map((item) => {
          const Icon = ICONS[item.icon];
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-xs ${
                active ? "text-brand font-semibold" : "text-ink-muted"
              }`}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="text-label-sm">{item.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
