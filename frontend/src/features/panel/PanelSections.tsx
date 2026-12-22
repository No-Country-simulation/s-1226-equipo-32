import { ArrowRight, Lightbulb, ThumbsUp, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { TooltipInfo } from "@/components/ui/TooltipInfo";
import { BudgetComparison } from "@/components/charts/BudgetComparison";
import { ExpenseDonut } from "@/components/charts/ExpenseDonut";
import { SaludGauge } from "@/components/ui/SaludGauge";
import type {
  AnalisisFinanciero,
  CapsulaEducativa,
  Habito,
  Moneda,
  Patron,
  Prioridad,
  Recomendacion,
} from "@/types/api";
import { formatMoney, formatPercent } from "@/lib/currency";

const PRIORIDAD_TONO: Record<Prioridad, BadgeTone> = {
  Alta: "danger",
  Media: "warning",
  Baja: "success",
};

/** Tarjeta KPI individual con tooltip educativo sobre el indicador. */
export function KpiCard({
  label,
  value,
  note,
  tooltip,
  highlight = false,
}: {
  label: string;
  value: string;
  note: string;
  tooltip: string;
  highlight?: boolean;
}) {
  return (
    <article className="bg-card border border-line rounded-card p-lg shadow-card flex flex-col gap-xs">
      <div className="flex items-center justify-between gap-xs">
        <span className="text-label-sm text-ink-muted">{label}</span>
        <TooltipInfo text={tooltip} />
      </div>
      <p
        className={`text-title-lg tabular-nums ${highlight ? "text-brand font-semibold" : "text-ink"}`}
      >
        {value}
      </p>
      <span className="text-label-sm text-ink-subtle">{note}</span>
    </article>
  );
}

/** Fila superior: medidor de salud + cápsula educativa ámbar. */
export function DiagnosticoHero({
  analisis,
  moneda,
}: {
  analisis: AnalisisFinanciero;
  moneda: Moneda;
}) {
  const { diagnostico, capsula_educativa } = analisis;
  const perfilTono: BadgeTone =
    diagnostico.perfil === "Saludable"
      ? "success"
      : diagnostico.perfil === "En riesgo"
        ? "danger"
        : "warning";

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
      {/* Puntaje y mensaje */}
      <Card className="lg:col-span-7 p-xl md:p-2xl flex flex-col sm:flex-row items-center gap-xl">
        <div className="shrink-0 w-[210px]">
          <SaludGauge score={diagnostico.puntaje_salud} size="sm" />
        </div>
        <div className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center gap-sm">
            <Badge tone={perfilTono} icon={<span aria-hidden="true">◉</span>}>
              {diagnostico.perfil}
            </Badge>
            <span className="text-label-sm text-ink-muted tabular-nums">
              Probabilidad asociada: {formatPercent(diagnostico.probabilidad)}
            </span>
          </div>
          <h2 className="text-h2 text-ink">
            {diagnostico.mensaje ?? "Tu diagnóstico financiero"}
          </h2>
          <p className="text-body-md text-ink-muted text-pretty">{diagnostico.resumen}</p>
        </div>
      </Card>

      {/* Cápsula Educativa Financiera: único uso del ámbar de acento */}
      <CapsulaCard capsula={capsula_educativa} moneda={moneda} tasaCambio={analisis.tasa_cambio_usd} />
    </section>
  );
}

export function CapsulaCard({
  capsula,
  moneda,
  tasaCambio,
}: {
  capsula: CapsulaEducativa;
  moneda: Moneda;
  tasaCambio: number;
}) {
  // El texto de la cápsula del diseño incluye un monto de ejemplo en NIO;
  // se convierte a la moneda activa para mantener consistencia visual.
  const contenido =
    moneda === "NIO"
      ? capsula.contenido
      : capsula.contenido.replace("C$ 1,200", formatMoney(1200, "USD", tasaCambio));

  return (
    <article className="lg:col-span-5 bg-accent-soft border border-line rounded-card p-xl md:p-2xl flex flex-col justify-between gap-md">
      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between gap-sm">
          <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-card text-accent-ink text-label-sm font-semibold">
            <Lightbulb className="size-4" aria-hidden="true" />
            Cápsula Educativa Financiera
          </span>
          <span className="text-label-sm text-accent-ink">Aprende en 1 min</span>
        </div>
        <h2 className="text-title-lg text-accent-ink">{capsula.titulo}</h2>
        <p className="text-body-md text-accent-ink text-pretty">{contenido}</p>
      </div>
      <Link
        href="/presupuesto"
        className="inline-flex items-center gap-xs text-label font-semibold text-accent-ink underline underline-offset-4"
      >
        {capsula.cta ?? "Ajustar mi presupuesto"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

/** Fila de gráficas: barras comparativas + dona de distribución. */
export function GraficasSection({
  analisis,
  moneda,
}: {
  analisis: AnalisisFinanciero;
  moneda: Moneda;
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
      <Card className="lg:col-span-7 flex flex-col gap-lg">
        <CardHeader title="Presupuestado vs. Gastado real" />
        <BudgetComparison
          rows={analisis.presupuesto_por_categoria}
          moneda={moneda}
          tasaCambio={analisis.tasa_cambio_usd}
        />
      </Card>
      <Card className="lg:col-span-5 flex flex-col gap-lg">
        <CardHeader title="Distribución de gastos" />
        <ExpenseDonut segments={analisis.distribucion_gastos} />
      </Card>
    </section>
  );
}

/** Patrones detectados, hábitos y recomendaciones priorizadas. */
export function DetallesSection({ analisis }: { analisis: AnalisisFinanciero }) {
  const positivos = analisis.habitos.filter((h) => h.tipo === "positivo");
  const riesgos = analisis.habitos.filter((h) => h.tipo === "riesgo");

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
      <div className="lg:col-span-7 flex flex-col gap-xl">
        <PatronesCard patrones={analisis.patrones_detectados} />
        <HabitosCard positivos={positivos} riesgos={riesgos} />
      </div>
      <RecomendacionesCard recomendaciones={analisis.recomendaciones} />
    </section>
  );
}

function PatronesCard({ patrones }: { patrones: Patron[] }) {
  return (
    <Card className="flex flex-col gap-md">
      <CardHeader title="Patrones detectados" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
        {patrones.map((patron) => (
          <div key={patron.tipo} className="p-md rounded-inner bg-surface border border-line">
            <span className="text-label-sm text-brand block">{patron.etiqueta}</span>
            <p className="text-body-md text-ink tabular-nums">{patron.detalle}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function HabitosCard({
  positivos,
  riesgos,
}: {
  positivos: Habito[];
  riesgos: Habito[];
}) {
  return (
    <Card className="grid grid-cols-1 sm:grid-cols-2 gap-xl">
      <div className="flex flex-col gap-sm">
        <h3 className="text-title-lg text-success-ink flex items-center gap-xs">
          <ThumbsUp className="size-5" aria-hidden="true" />
          Hábitos positivos
        </h3>
        <ul className="flex flex-col gap-sm text-body-md text-ink-muted">
          {positivos.map((habito) => (
            <li key={habito.texto}>• {habito.texto}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-sm">
        <h3 className="text-title-lg text-danger-ink flex items-center gap-xs">
          <AlertTriangle className="size-5" aria-hidden="true" />
          Hábitos de riesgo
        </h3>
        <ul className="flex flex-col gap-sm text-body-md text-ink-muted">
          {riesgos.map((habito) => (
            <li key={habito.texto}>• {habito.texto}</li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function RecomendacionesCard({ recomendaciones }: { recomendaciones: Recomendacion[] }) {
  return (
    <Card className="lg:col-span-5 flex flex-col gap-md">
      <CardHeader title="Recomendaciones priorizadas" />
      {recomendaciones.map((rec) => (
        <div
          key={rec.texto}
          className="p-md rounded-inner bg-surface border border-line flex flex-col gap-xs"
        >
          <div className="flex items-center justify-between gap-sm">
            <Badge tone={PRIORIDAD_TONO[rec.prioridad]}>Prioridad {rec.prioridad}</Badge>
            <span className="text-label-sm text-ink-subtle tabular-nums">
              {rec.ahorro_estimado ?? rec.etiqueta}
            </span>
          </div>
          <p className="text-body-md text-ink">{rec.texto}</p>
        </div>
      ))}
    </Card>
  );
}
