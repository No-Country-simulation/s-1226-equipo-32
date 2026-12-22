"use client";

import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { CurrencyToggle, HorizonToggle } from "@/components/ui/CurrencyControls";
import { Skeleton, SkeletonKpiCard } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/StatePanel";
import { ButtonLink } from "@/components/ui/Button";
import { useDemoResource } from "@/hooks/useDemoResource";
import { formatMoney, formatPercent } from "@/lib/currency";
import { DEMO_ANALISIS } from "@/lib/demo-data";
import { useAppSelector } from "@/store/hooks";
import type { Horizonte } from "@/types/api";
import {
  DetallesSection,
  DiagnosticoHero,
  GraficasSection,
  KpiCard,
} from "@/features/panel/PanelSections";

/** Factor de escala de los montos mensuales demo por horizonte seleccionado. */
const FACTOR_HORIZONTE: Record<Horizonte, number> = {
  Mensual: 1,
  Quincenal: 0.5,
  Semanal: 0.25,
  Diario: 1 / 30,
};

/** Esqueleto completo del dashboard (respeta la grilla de la pantalla real). */
function PanelSkeleton() {
  return (
    <div className="flex flex-col gap-2xl" aria-busy="true" aria-label="Cargando panel de resultados">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        <Skeleton className="lg:col-span-7 h-[240px] rounded-card" />
        <Skeleton className="lg:col-span-5 h-[240px] rounded-card" />
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-lg">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonKpiCard key={i} />
        ))}
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        <Skeleton className="lg:col-span-7 h-[260px] rounded-card" />
        <Skeleton className="lg:col-span-5 h-[260px] rounded-card" />
      </section>
      <Skeleton className="h-[220px] rounded-card" />
    </div>
  );
}

/**
 * Panel de Resultados (/panel): diagnóstico completo del usuario.
 * Los datos provienen hoy de DEMO_ANALISIS vía useDemoResource; para conectar
 * el backend basta cambiar ese hook por el query de RTK Query más adelante.
 */
export default function PanelPage() {
  const moneda = useAppSelector((state) => state.ui.moneda);
  const horizonte = useAppSelector((state) => state.ui.horizonte);
  const { data, isLoading, isError, estado, refetch } = useDemoResource(DEMO_ANALISIS, 380);

  const factor = FACTOR_HORIZONTE[horizonte];
  const money = (valor: number) =>
    formatMoney(valor * factor, moneda, DEMO_ANALISIS.tasa_cambio_usd);

  return (
    <AppShell>
      <PageHeader
        title="Panel de Resultados"
        description="Diagnóstico actualizado vía API REST • Diciembre 2026"
        actions={
          <>
            <HorizonToggle />
            <CurrencyToggle />
          </>
        }
      />

      {isLoading ? (
        <PanelSkeleton />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : estado === "vacio" || !data ? (
        <EmptyState
          title="Aún no hay un diagnóstico disponible"
          description="Carga tus movimientos y datos financieros para generar tu puntaje de salud y recomendaciones."
          action={<ButtonLink href="/datos">Ir a Mis Datos</ButtonLink>}
        />
      ) : (
        <>
          <DiagnosticoHero analisis={data} moneda={moneda} />

          {/* 5 KPIs con micro-educación "?" */}
          <section aria-label="Indicadores clave" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-lg">
            <KpiCard
              label="Ingreso"
              value={money(data.resumen_financiero.ingreso_total)}
              note="Base estable"
              tooltip="Total de ingresos netos en el horizonte seleccionado"
            />
            <KpiCard
              label="Gastos totales"
              value={money(data.resumen_financiero.gasto_total)}
              note={`${formatPercent(data.resumen_financiero.gasto_total / data.resumen_financiero.ingreso_total, 1)} del ingreso`}
              tooltip="Suma de todos tus egresos clasificados en el periodo"
            />
            <KpiCard
              label="Ahorro estimado"
              value={money(data.resumen_financiero.ahorro_estimado)}
              note="+8% vs. mes anterior"
              tooltip="Diferencia disponible entre tus ingresos y tus gastos"
              highlight
            />
            <KpiCard
              label="Deuda / Ingreso"
              value={formatPercent(data.resumen_financiero.relacion_deuda_ingreso, 1)}
              note="Zona moderada"
              tooltip="Porcentaje de tu ingreso mensual comprometido en cuotas de deuda. Ideal: menor al 30%."
            />
            <KpiCard
              label="Esencial vs. No esencial"
              value={`${Math.round(data.resumen_financiero.proporcion_esencial * 100)}% / ${Math.round((1 - data.resumen_financiero.proporcion_esencial) * 100)}%`}
              note="Meta ideal: 70% / 30%"
              tooltip="Proporción entre necesidades básicas (vivienda, comida) y deseos/ocio"
            />
          </section>

          <GraficasSection analisis={data} moneda={moneda} />
          <DetallesSection analisis={data} />
        </>
      )}
    </AppShell>
  );
}
