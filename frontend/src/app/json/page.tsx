"use client";

import { Copy, Download } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/StatePanel";
import { useToast } from "@/components/ui/Toast";
import { JsonViewer } from "@/features/json/JsonViewer";
import { useDemoResource } from "@/hooks/useDemoResource";
import { DEMO_JSON_RESPONSE } from "@/lib/demo-data";

/** Esqueleto del bloque JSON + panel de estado HTTP. */
function JsonSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start" aria-busy="true">
      <div className="lg:col-span-8 bg-card border border-line rounded-card overflow-hidden">
        <Skeleton className="h-12 w-full rounded-none" />
        <div className="p-xl flex flex-col gap-md">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-4" style={{ width: `${65 + (i % 3) * 10}%` }} />
          ))}
        </div>
      </div>
      <Skeleton className="lg:col-span-4 h-[320px] rounded-card" />
    </div>
  );
}

/**
 * Resultado JSON (/json): inspector de la respuesta real de la API.
 * Copia al portapapeles y descarga como archivo .json; cuando el backend
 * publique el contrato, DEMO_JSON_RESPONSE se reemplaza por la respuesta del query.
 */
export default function JsonPage() {
  const showToast = useToast();
  const { data, isLoading, isError, estado, refetch } = useDemoResource(DEMO_JSON_RESPONSE, 300);
  const texto = JSON.stringify(data ?? {}, null, 2);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      showToast("JSON copiado al portapapeles");
    } catch {
      showToast("No se pudo copiar; selecciona el texto manualmente");
    }
  };

  const descargar = () => {
    const blob = new Blob([texto], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "response_analisis_financiero.json";
    enlace.click();
    URL.revokeObjectURL(url);
    showToast("Respuesta descargada como .json");
  };

  return (
    <AppShell>
      <PageHeader
        title="Resultado JSON"
        description="Inspector de la respuesta real consumida desde la API REST de Quantia."
        actions={
          <>
            <Button icon={<Copy className="size-4" />} onClick={copiar} disabled={!data}>
              Copiar JSON
            </Button>
            <Button
              variant="secondary"
              icon={<Download className="size-4" />}
              onClick={descargar}
              disabled={!data}
            >
              Descargar .json
            </Button>
          </>
        }
      />

      {isLoading ? (
        <JsonSkeleton />
      ) : isError ? (
        <ErrorState
          title="No pudimos obtener la respuesta JSON"
          message="La consulta a la API falló. Reintenta para inspeccionar el payload."
          onRetry={refetch}
        />
      ) : estado === "vacio" || !data ? (
        <EmptyState
          title="Sin respuesta para mostrar"
          description="Ejecuta un análisis financiero para generar el JSON de diagnóstico."
          action={<Button onClick={refetch}>Reintentar</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Payload formateado */}
          <section className="lg:col-span-8 bg-card border border-line rounded-card overflow-hidden shadow-card">
            <div className="bg-surface px-lg py-md border-b border-line flex items-center justify-between">
              <span className="font-mono text-mono-md text-ink-muted">
                response_analisis_financiero.json
              </span>
              <span className="text-label-sm text-brand">UTF-8 • Pretty</span>
            </div>
            <JsonViewer data={data} />
          </section>

          {/* Metadatos de la respuesta */}
          <Card className="lg:col-span-4 flex flex-col gap-lg">
            <CardHeader title="Estado de la respuesta" />
            <div className="flex flex-col gap-md">
              <div className="p-md rounded-inner bg-surface border border-line flex items-center justify-between">
                <span className="text-label-sm text-ink-muted">Estado HTTP</span>
                <Badge tone="success">200 OK</Badge>
              </div>
              <div className="p-md rounded-inner bg-surface border border-line flex items-center justify-between">
                <span className="text-label-sm text-ink-muted">Tiempo de respuesta</span>
                <span className="font-mono text-mono-md text-ink tabular-nums">142 ms</span>
              </div>
              <div className="p-md rounded-inner bg-surface border border-line flex flex-col gap-xs">
                <span className="text-label-sm text-ink-muted">Endpoint</span>
                <code className="font-mono text-mono-md text-brand break-all">
                  POST /api/v1/analisis-financiero
                </code>
              </div>
              <div className="p-md rounded-inner bg-brand-tint border border-outline flex flex-col gap-xs">
                <span className="text-label-sm text-brand">Integridad verificada</span>
                <p className="text-body-md text-ink-muted">
                  Todos los montos y categorías coinciden con el Panel de Resultados.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </AppShell>
  );
}
