"use client";

import {
  ArrowRight,
  Tags,
  Lightbulb,
  MonitorCheck,
  Moon,
  PlayCircle,
  ShieldCheck,
  Sun,
  School,
} from "lucide-react";
import Link from "next/link";
import { CurrencyToggle } from "@/components/ui/CurrencyControls";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/StatePanel";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { SaludGauge } from "@/components/ui/SaludGauge";
import { useDemoResource } from "@/hooks/useDemoResource";
import { useTheme } from "@/hooks/useTheme";
import { formatMoney } from "@/lib/currency";
import { DEMO_ANALISIS } from "@/lib/demo-data";
import { useAppSelector } from "@/store/hooks";

/** Pilares del producto (sección Beneficios del diseño Inicio). */
const BENEFICIOS = [
  {
    icon: Tags,
    title: "Clasificación automática",
    description:
      "Organizamos tus transacciones en 12 categorías clave, desde Alimentación y Vivienda hasta Suscripciones y Ahorro, incluso desde fotos de recibos.",
    accent: false,
  },
  {
    icon: MonitorCheck,
    title: "Diagnóstico claro",
    description:
      "Conoce tu puntaje de 0 a 100, tu perfil financiero (Saludable, En observación o En riesgo) y compara lo presupuestado frente a tu gasto real.",
    accent: false,
  },
  {
    icon: School,
    title: "Recomendaciones educativas",
    description:
      "Recibe acciones priorizadas y una Cápsula Educativa Financiera adaptada a tus hábitos, con explicaciones simples en cada indicador.",
    accent: true,
  },
];

/**
 * Pantalla de Inicio (landing pública, sin AppShell).
 * Muestra el preview del diagnóstico con los mismos datos de demostración que el Panel;
 * al conectarse la API, se sustituye useDemoResource por el hook de RTK Query.
 */
export default function InicioPage() {
  const moneda = useAppSelector((state) => state.ui.moneda);
  const { isDark, toggleTheme } = useTheme();
  const preview = useDemoResource(DEMO_ANALISIS, 280);
  const diagnostico = DEMO_ANALISIS.diagnostico;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra superior fija */}
      <header className="sticky top-0 z-30 bg-card border-b border-line">
        <div className="max-w-[1280px] mx-auto px-lg md:px-2xl min-h-[72px] py-sm flex items-center justify-between gap-sm md:gap-lg">
          <Logo size={36} />
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-lg lg:gap-xl">
            <a href="#beneficios" className="text-body-md text-ink-muted hover:text-brand transition-colors duration-state-change">
              Beneficios
            </a>
            <a href="#confianza" className="text-body-md text-ink-muted hover:text-brand transition-colors duration-state-change">
              Seguridad API
            </a>
            <Link href="/panel" className="text-body-md text-ink-muted hover:text-brand transition-colors duration-state-change">
              Panel Demo
            </Link>
          </nav>

          <div className="flex items-center gap-xs sm:gap-sm shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              title={isDark ? "Tema claro" : "Tema oscuro"}
              className="size-11 shrink-0 rounded-control border border-outline bg-surface text-ink-muted hover:text-brand flex items-center justify-center cursor-pointer transition-colors duration-state-change"
            >
              {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <div className="hidden lg:block">
              <CurrencyToggle label="Moneda de vista previa" />
            </div>
            <div className="hidden lg:block">
              <ButtonLink href="/login" variant="tertiary">
                Iniciar sesión
              </ButtonLink>
            </div>
            <ButtonLink href="/datos" className="whitespace-nowrap">
              <span className="sm:hidden">Analizar</span>
              <span className="hidden sm:inline">Analizar mis finanzas</span>
            </ButtonLink>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: propuesta de valor + preview de diagnóstico */}
        <section className="max-w-[1280px] mx-auto px-lg md:px-2xl py-3xl md:py-5xl">
          {/* Dos columnas con anchos porcentuales explícitos (7/12 y 5/12 del
              diseño) y flex-wrap: se mantiene lado a lado incluso con zoom o
              escalado de Windows, y se apila centrado en pantallas chicas. */}
          <div className="flex flex-wrap items-center justify-center gap-xl lg:gap-3xl">
            <div className="w-full md:w-[58%] lg:w-[calc(58.33%-20px)] min-w-0 max-w-[680px] flex flex-col items-center md:items-start gap-xl text-center md:text-left">
              <Badge tone="brand" className="self-center md:self-start" icon={<span aria-hidden="true">✦</span>}>
                Salud y educación financiera para Latinoamérica
              </Badge>
              <h1 className="text-display-lg-mobile md:text-display-lg text-ink text-balance">
                Entiende tu dinero. Mejora tu salud financiera.
              </h1>
              <p className="text-body-lg text-ink-muted max-w-prose text-pretty">
                Quantia transforma tus movimientos diarios en un diagnóstico claro, multimoneda (NIO C$ y USD $) y con recomendaciones educativas personalizadas para que tomes mejores decisiones sin complicaciones.
              </p>
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center md:justify-start gap-md pt-sm">
                <ButtonLink href="/datos" icon={<ArrowRight className="size-5" />}>
                  Analizar mis finanzas
                </ButtonLink>
                <ButtonLink
                  href="/panel"
                  variant="secondary"
                  icon={<PlayCircle className="size-5" />}
                >
                  Probar con datos de ejemplo
                </ButtonLink>
              </div>
            </div>

            {/* Tarjeta de vista previa con estados de carga / error */}
            <div className="w-full md:w-[38%] lg:w-[calc(41.67%-20px)] min-w-0 max-w-[472px]">
              {preview.isLoading ? (
                <div className="bg-card border border-line rounded-card p-xl md:p-2xl flex flex-col gap-xl">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-6 w-56" />
                  <Skeleton className="h-32 w-full rounded-full" />
                  <div className="grid grid-cols-2 gap-md">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                </div>
              ) : preview.isError ? (
                <ErrorState
                  title="No pudimos cargar la vista previa"
                  message="Vuelve a intentarlo para ver un ejemplo de diagnóstico financiero."
                  onRetry={preview.refetch}
                />
              ) : (
                <article className="bg-card border border-line rounded-card p-xl md:p-2xl shadow-card flex flex-col gap-xl">
                  <header className="flex flex-wrap items-start justify-between gap-sm">
                    <div className="min-w-0">
                      <span className="text-label-sm text-ink-subtle block">
                        Vista previa de diagnóstico
                      </span>
                      <h2 className="text-title-lg text-ink">Puntaje de Salud Financiera</h2>
                    </div>
                    <Badge tone="warning">En observación</Badge>
                  </header>

                  <div className="flex flex-col items-center justify-center py-md">
                    <SaludGauge
                      score={diagnostico.puntaje_salud}
                      caption={`de 100 puntos • Probabilidad ${Math.round(diagnostico.probabilidad * 100)}%`}
                    />
                  </div>

                  {/* Mini KPIs locales: reaccionan al conmutador global de moneda */}
                  <div className="grid grid-cols-2 gap-md pt-md border-t border-line">
                    <div className="bg-surface rounded-inner p-md">
                      <span className="text-label-sm text-ink-muted block">Ahorro mensual</span>
                      <span className="text-title-lg text-ink tabular-nums">
                        {formatMoney(DEMO_ANALISIS.resumen_financiero.ahorro_estimado, moneda, DEMO_ANALISIS.tasa_cambio_usd)}
                      </span>
                    </div>
                    <div className="bg-accent-soft rounded-inner p-md">
                      <span className="text-label-sm text-accent-ink flex items-center gap-xs">
                        <Lightbulb className="size-4" aria-hidden="true" />
                        Cápsula activa
                      </span>
                      <span className="text-body-md text-accent-ink block">
                        Reduce gastos hormiga 12%
                      </span>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section
          id="beneficios"
          className="max-w-[1280px] mx-auto px-lg md:px-2xl py-3xl border-t border-line"
        >
          <div className="mb-2xl max-w-2xl">
            <h2 className="text-h2 text-ink mb-sm">
              Diseñado para darte claridad sin jerga financiera
            </h2>
            <p className="text-body-lg text-ink-muted">
              Tres pilares que convierten tus recibos, deudas y gastos en un plan sencillo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
            {BENEFICIOS.map(({ icon: Icon, title, description, accent }) => (
              <article
                key={title}
                className="h-full bg-card border border-line rounded-card p-xl shadow-card flex flex-col gap-md"
              >
                <span
                  className={`inline-flex items-center justify-center size-12 rounded-inner ${
                    accent ? "bg-accent-soft text-accent-ink" : "bg-brand-tint text-brand"
                  }`}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-title-lg text-ink">{title}</h3>
                <p className="text-body-md text-ink-muted text-pretty">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Confianza / seguridad de la API */}
        <section id="confianza" className="max-w-[1280px] mx-auto px-lg md:px-2xl py-3xl">
          <div className="bg-brand-tint border border-outline rounded-card p-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-xl">
            <div className="flex items-start gap-lg">
              <span className="inline-flex items-center justify-center size-12 rounded-full bg-brand text-card shrink-0">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="text-title-lg text-ink">
                  Datos procesados en tiempo real vía API segura
                </h2>
                <p className="text-body-md text-ink-muted max-w-prose">
                  Quantia es una herramienta educativa independiente (no un banco). Tus movimientos se analizan mediante API REST cifrada y puedes inspeccionar el resultado JSON completo en cualquier momento.
                </p>
              </div>
            </div>
            <ButtonLink href="/json" variant="secondary" icon={<span className="font-mono">{"{ }"}</span>}>
              Ver inspector API
            </ButtonLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-card">
        <div className="max-w-[1280px] mx-auto px-lg md:px-2xl py-xl flex flex-col sm:flex-row items-center justify-between gap-md">
          <p className="text-label-sm text-ink-subtle">
            Quantia • Asistente inteligente de salud y educación financiera
          </p>
          <p className="text-label-sm text-ink-subtle">Multimoneda: NIO (C$) y USD ($)</p>
        </div>
      </footer>
    </div>
  );
}
