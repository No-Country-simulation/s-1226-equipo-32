"use client";

import {
  Camera,
  ScanText,
  House,
  Repeat,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CurrencyToggle } from "@/components/ui/CurrencyControls";
import { BudgetRow } from "@/components/ui/ProgressBar";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/StatePanel";
import { useToast } from "@/components/ui/Toast";
import { useDemoResource } from "@/hooks/useDemoResource";
import { formatMoney } from "@/lib/currency";
import { DEMO_ANALISIS, DEMO_PRESUPUESTO } from "@/lib/demo-data";
import { useAppSelector } from "@/store/hooks";
import type { PresupuestoCategoriaDetalle } from "@/types/api";

const ICONOS_CATEGORIA: Record<PresupuestoCategoriaDetalle["icono"], typeof House> = {
  restaurant: Utensils,
  home: House,
  subscriptions: Repeat,
};

/** Esqueleto de la pantalla de presupuestos, deudas y lista inteligente. */
function PresupuestoSkeleton() {
  return (
    <div className="flex flex-col gap-2xl" aria-busy="true" aria-label="Cargando presupuestos">
      <Skeleton className="h-[300px] rounded-card" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl">
        <Skeleton className="lg:col-span-5 h-[360px] rounded-card" />
        <Skeleton className="lg:col-span-7 h-[360px] rounded-card" />
      </div>
    </div>
  );
}

/**
 * Pantalla Presupuesto y Listas (/presupuesto):
 * 1) topes mensuales por categoría, 2) compromisos de deuda con abonos,
 * 3) lista de supermercado y conciliación OCR del recibo.
 */
export default function PresupuestoPage() {
  const moneda = useAppSelector((state) => state.ui.moneda);
  const showToast = useToast();
  const { data, isLoading, isError, estado, refetch } = useDemoResource(DEMO_PRESUPUESTO, 340);
  const [items, setItems] = useState(DEMO_PRESUPUESTO.lista_supermercado);
  const [mostrarOcr, setMostrarOcr] = useState(true);

  const money = (valor: number) =>
    formatMoney(valor, moneda, DEMO_ANALISIS.tasa_cambio_usd);

  const toggleItem = (id: string) =>
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, marcado: !item.marcado } : item)),
    );

  return (
    <AppShell>
      <PageHeader
        title="Presupuesto y Listas"
        description="Controla tus topes mensuales, registra abonos a deudas y concilia recibos de supermercado."
        actions={<CurrencyToggle />}
      />

      {isLoading ? (
        <PresupuestoSkeleton />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : estado === "vacio" || !data ? (
        <EmptyState
          title="Todavía no configuraste topes"
          description="Define un presupuesto mensual por categoría para recibir alertas antes de excederte."
          action={<Button onClick={refetch}>Configurar presupuesto</Button>}
        />
      ) : (
        <>
          {/* Bloque 1: topes por categoría */}
          <Card className="flex flex-col gap-xl p-xl md:p-2xl">
            <div className="flex items-center justify-between gap-md">
              <h2 className="text-h2 text-ink">Presupuesto mensual por categoría</h2>
              <span className="text-label-sm text-ink-muted">
                {data.categorias.length} categorías principales
              </span>
            </div>
            <div className="flex flex-col gap-lg">
              {data.categorias.map((cat) => {
                const Icon = ICONOS_CATEGORIA[cat.icono];
                return (
                  <BudgetRow
                    key={cat.categoria}
                    icon={<Icon className="size-5" />}
                    label={cat.categoria}
                    spent={cat.gastado}
                    budget={cat.presupuestado}
                    percent={cat.porcentaje}
                    tone={cat.tono}
                    status={cat.estado}
                    money={money}
                  />
                );
              })}
            </div>
          </Card>

          {/* Bloques 2 y 3: deudas + lista y conciliación OCR */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            <Card className="lg:col-span-5 flex flex-col gap-lg">
              <h2 className="text-h2 text-ink">Compromisos de deuda y abonos</h2>
              <div className="flex flex-col gap-md">
                {data.deudas.map((deuda, index) => (
                  <article
                    key={deuda.id}
                    className="p-lg rounded-inner bg-surface border border-line flex flex-col gap-md"
                  >
                    <div className="flex items-start justify-between gap-sm">
                      <div>
                        <h3 className="text-title-lg text-ink">{deuda.nombre}</h3>
                        <p className="text-label-sm text-ink-muted">{deuda.proximo_pago}</p>
                      </div>
                      <Badge tone={deuda.moneda === "USD" ? "accent" : "brand"}>
                        {deuda.moneda}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-body-md tabular-nums">
                      <span className="text-ink-muted">Saldo pendiente:</span>
                      <strong className="text-ink">
                        {formatMoney(deuda.saldo, deuda.moneda)}
                      </strong>
                    </div>
                    <Button
                      variant={index === 0 ? "primary" : "secondary"}
                      className="w-full"
                      onClick={() => showToast(`Abono registrado en ${deuda.nombre}`)}
                    >
                      Registrar abono
                    </Button>
                  </article>
                ))}
              </div>
            </Card>

            <Card className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                <div>
                  <h2 className="text-h2 text-ink">Lista de supermercado inteligente</h2>
                  <p className="text-body-md text-ink-muted">
                    Sube una foto de tu recibo para conciliar lo planificado vs. real.
                  </p>
                </div>
                <Button
                  icon={<Camera className="size-5" />}
                  className="shrink-0"
                  onClick={() => {
                    setMostrarOcr((prev) => !prev);
                    showToast("Panel de conciliación OCR actualizado");
                  }}
                >
                  Subir foto de recibo
                </Button>
              </div>

              {/* Ítems planificados (checklist interactiva) */}
              <div className="divide-y divide-line border border-line rounded-inner">
                {items.map((item) => (
                  <label
                    key={item.id}
                    className="p-md flex items-center justify-between gap-md cursor-pointer hover:bg-surface transition-colors duration-state-change"
                  >
                    <div className="flex items-center gap-md">
                      <input
                        type="checkbox"
                        checked={item.marcado}
                        onChange={() => toggleItem(item.id)}
                        className="size-4 accent-brand"
                        aria-label={item.nombre}
                      />
                      <div>
                        <p
                          className={`text-body-md ${
                            item.marcado ? "text-ink line-through" : "text-ink"
                          }`}
                        >
                          {item.nombre}
                        </p>
                        <span className="inline-block px-sm py-xs rounded-full bg-brand-tint text-brand text-label-sm">
                          {item.categoria}
                        </span>
                      </div>
                    </div>
                    <span className="text-body-md text-ink tabular-nums">
                      Est. {money(item.estimado)}
                    </span>
                  </label>
                ))}
              </div>

              {/* Panel de conciliación OCR */}
              {mostrarOcr ? (
                <div className="p-lg rounded-inner bg-brand-tint border border-outline flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm">
                      <ScanText className="size-5 text-brand" aria-hidden="true" />
                      <h3 className="text-title-lg text-ink">
                        Vista de conciliación OCR (Recibo {data.ocr.recibo})
                      </h3>
                    </div>
                    <Badge tone="success">{data.ocr.items_detectados} ítems detectados</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-md bg-card p-md rounded-control border border-line">
                    <div>
                      <span className="text-label-sm text-ink-subtle block">Total planificado</span>
                      <span className="text-title-lg text-ink tabular-nums">
                        {money(data.ocr.total_planificado)}
                      </span>
                    </div>
                    <div>
                      <span className="text-label-sm text-ink-subtle block">Total real en recibo</span>
                      <span className="text-title-lg text-warning-ink tabular-nums">
                        {money(data.ocr.total_real)} ({data.ocr.variacion})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-sm">
                    <Button onClick={() => showToast("Recibo procesado y conciliado")}>
                      Confirmar conciliación
                    </Button>
                  </div>
                </div>
              ) : null}
            </Card>
          </div>
        </>
      )}
    </AppShell>
  );
}
