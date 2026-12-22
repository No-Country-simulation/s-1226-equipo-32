# Arquitectura del Frontend — Quantia

> **Equipo 32 · Rama `feat/frontend`**  
> Guía de trabajo para las dos personas de frontend: división equilibrada de las 8 pantallas, componentes compartidos y detalle de cómo está armada cada página.

La fuente visual de verdad es el sistema de diseño exportado de Google Stitch en [`design/stitch/`](../design/stitch/quantia_sistema_de_dise_o.md) (`DESIGN.md` + los `code.html` de cada pantalla). El contrato de datos está en `docs/arquitectura-flujo.md`; los paths de endpoints se ajustarán cuando se publique `docs/openapi.yaml` (hoy vacío).

---

## 1. División equilibrada de las 8 pantallas

Se emparejaron las pantallas por **carga visual + cantidad de componentes + interacción**, no simplemente por orden del flujo. A cada pantalla se le asignó una dificultad estimada (1–5) y se repartió para que ambos lotes sumen **15 puntos** y tengan una mezcla similar de pantallas pesadas, medianas y ligeras:

| # | Pantalla | Ruta | Dificultad | Componentes / interacción principales | Lote |
|---|---|---|---|---|---|
| 1 | Inicio | `/` | 3 | Hero, preview del gauge, toggle NIO/USD, tema, beneficios, bloque de confianza | **A** |
| 2 | Panel de Resultados | `/panel` | 5 | Gauge, cápsula educativa, 5 KPIs con tooltips, barras comparativas, dona, patrones, hábitos, recomendaciones, horizonte + moneda | **A** |
| 3 | Presupuesto y Listas | `/presupuesto` | 5 | Topes por categoría, deudas y abonos, checklist de supermercado, panel de conciliación OCR | **A** |
| 4 | Resultado JSON | `/json` | 2 | Visor con resaltado de sintaxis, copiar, descargar `.json`, metadatos HTTP | **A** |
| 5 | Acceso / Login | `/login` | 3 | Layout 2 columnas, ilustración SVG, formulario, cuenta demo, error y skeleton de sesión | **B** |
| 6 | Mis Datos | `/datos` | 4 | Stepper de 2 pasos, campos con tooltips, carga de movimientos/CSV, tabla de clasificación | **B** |
| 7 | Movimientos | `/movimientos` | 4 | Tabla filtrable, búsqueda, edición en línea de categoría, estados de carga/error | **B** |
| 8 | Evolución Financiera | `/evolucion` | 4 | Gráficas comparativas mes a mes con Recharts, selector de rango, KPIs de tendencia | **B** |

**Totales: Lote A = 3 + 5 + 5 + 2 = 15 · Lote B = 3 + 4 + 4 + 4 = 15.**

### Criterio de agrupación

- **Lote A — Consulta y visualización:** `Inicio`, `Panel`, `Presupuesto y Listas`, `Resultado JSON`. Comparte `SaludGauge`, `ProgressBar`, `BudgetComparison`, `ExpenseDonut`, `TooltipInfo`, `CurrencyToggle`, `HorizonToggle` y `AppShell`.
- **Lote B — Captura y flujo de datos:** `Login`, `Mis Datos`, `Movimientos`, `Evolución`. Comparte `Input`, formularios, `SkeletonTable`, `AppShell`, navegación con JWT y gráficas de Recharts.

Ambos lotes usan exactamente la misma base compartida (`src/components/ui`, `src/components/layout`, `src/store`, `src/hooks`, `src/lib`, `src/types`) y el mismo patrón de estados de carga / vacío / error. **Ningún integrante debe modificar la base compartida sin avisar al otro**; si necesita un componente nuevo, lo agrega en `src/components/ui/` o en `src/features/<dominio>/`.

### Estado de implementación

| Lote | Estado | Rutas |
|---|---|---|
| **A (esta sesión)** | ✅ Implementadas y validadas con `npm run lint` + `npm run build` | `/`, `/panel`, `/presupuesto`, `/json` |
| **B (pendiente)** | 🟡 Base lista (`AppShell`, `Input`, `Badge`, `Button`, `SkeletonTable`, `authApi`, hooks); faltan los `page.tsx` y componentes de `features/` | `/login`, `/datos`, `/movimientos`, `/evolucion` |

---

## 2. Base compartida (ya lista para ambos lotes)

### Tokens y tema — `src/app/globals.css`

`@theme inline` replica la configuración remota de Tailwind del `DESIGN.md`:

- **Colores** en variables CSS (`--app-*`), con tema claro y `.dark`: `brand` (`#0F766E`), `brand-hover`, `brand-soft`, `brand-tint`, `accent` (`#F59E0B`), `surface`, `card`, `subtle`, `line`, `outline`, `ink`, `ink-muted`, `ink-subtle`, `success|warning|danger` (+ `-soft` / `-ink`) y `chart-teal|mint|amber|indigo|orange|slate`.
- **Tipografía**: `Plus Jakarta Sans` (`--font-jakarta`) e `IBM Plex Mono` (`--font-plex-mono`), escala `display-lg`, `headline-lg/md`, `title-lg`, `body-lg/md`, `label-lg/sm`, `mono-md` (más alias cortos `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-label`).
- **Spacing**: grilla de 8px (`xs=4`, `sm=8`, `md=12`, `lg=16`, `xl=24`, `2xl=32`, `3xl=40`, `4xl=48`, `5xl=64`). Se declaran además `--max-width-xs..5xl` para que `max-w-sm/md/2xl` no sean sobreescritos por `--spacing-*` (Tailwind v4 resuelve `--max-width` antes que `--spacing`; sin esto `max-w-2xl` quedaba en 32px y comprimía el texto).
- **Formas**: `rounded-card` (16px), `rounded-control` (10px), `rounded-inner` (12px).
- **Motion**: `duration-state-change` (180ms), `duration-surface-enter` (260ms) y `.skeleton-shimmer` (1.6s), desactivados con `prefers-reduced-motion`.

### Store — `src/store/`

| Archivo | Responsabilidad |
|---|---|
| `index.ts` | `makeStore()` crea una instancia por montaje/request; registra reducer + middleware de `quantiaApi` |
| `slices/authSlice.ts` | JWT + `AuthUser` (`userId` del token) **solo en memoria**; `setCredentials` / `clearCredentials` |
| `slices/uiSlice.ts` | `moneda: "NIO" \| "USD"` y `horizonte: "Diario" \| ... \| "Mensual"` |
| `api/quantiaApi.ts` | `fetchBaseQuery` con `NEXT_PUBLIC_API_URL` e inyección automática de `Bearer` desde `state.auth.token` |
| `api/tags.ts` | `tagTypes` para invalidación cruzada de caché |
| `api/endpoints/authApi.ts` | `useLoginMutation` (`POST /api/v1/auth/login`) |
| `api/endpoints/analisisApi.ts` | `useAnalisisFinancieroMutation`, `useEvolucionQuery` |

> El caché de RTK Query es la única fuente de verdad de datos del servidor. Los slices no duplican respuestas de la API.

### Hooks comunes — `src/hooks/`

- `useTheme()`: alterna la clase `dark` en `<html>` con `useSyncExternalStore`; guarda **solo** la preferencia visual en `localStorage` (nunca token ni datos de usuario).
- `useDemoResource<T>(data, delayMs)`: **puente temporal** mientras `docs/openapi.yaml` está vacío. Devuelve `{ data, isLoading, isError, estado, refetch }`, la misma forma que un hook de RTK Query, para reemplazarlo por una sola línea cuando exista la API.

### Datos de demostración — `src/lib/demo-data.ts`

`DEMO_ANALISIS`, `DEMO_EVOLUCION`, `DEMO_MOVIMIENTOS`, `DEMO_PRESUPUESTO` y `DEMO_JSON_RESPONSE` reproducen los values numéricos de los `code.html`. Son **solo para visualizar el diseño**: no calculan ningún indicador financiero. `formatMoney` / `formatMoneyShort` / `formatPercent` en `src/lib/currency.ts` convierten NIO ↔ USD con `tasa_cambio_usd` y `tabular-nums`.

### Componentes reutilizables — `src/components/`

| Componente | Archivo | Uso |
|---|---|---|
| `Button`, `ButtonLink` | `ui/Button.tsx` | Acciones y navegación; variantes `primary`, `secondary`, `tertiary`, `danger`, estado `loading`, ícono |
| `Card`, `CardHeader` | `ui/Card.tsx` | Superficie base (borde `line`, 16px, sombra suave) + encabezado de sección |
| `Badge` | `ui/Badge.tsx` | Pills semánticas (`brand`, `accent`, `success`, `warning`, `danger`, `neutral`), siempre con texto |
| `Input` | `ui/Input.tsx` | Campos con etiqueta, hint, error y tooltip educativo `?` |
| `SegmentedControl` | `ui/SegmentedControl.tsx` | Selector genérico tipado para moneda, horizonte y filtros |
| `CurrencyToggle`, `HorizonToggle` | `ui/CurrencyControls.tsx` | Conectados a `uiSlice`; comparten el valor entre todas las rutas |
| `TooltipInfo` | `ui/TooltipInfo.tsx` | Botón `?` de micro-educación (hover + foco + `title`) |
| `Skeleton`, `SkeletonKpiCard`, `SkeletonCard`, `SkeletonTable` | `ui/Skeleton.tsx` | Esqueletos shimmer que imitan la geometría real |
| `ErrorState`, `EmptyState` | `ui/StatePanel.tsx` | Errores en lenguaje humano con **Reintentar**; vacíos con CTA |
| `ToastProvider`, `useToast` | `ui/Toast.tsx` | Confirmaciones breves en esquina superior derecha |
| `SaludGauge` | `ui/SaludGauge.tsx` | Medidor semicircular SVG 0–100 (`size="sm" \| "md"`), calcula `stroke-dashoffset` |
| `ProgressBar`, `BudgetRow` | `ui/ProgressBar.tsx` | Barra de avance y fila de presupuesto con badge de estado |
| `Logo` | `layout/Logo.tsx` | Isotipo SVG de Stitch + wordmark (opcional para sidebar plegado) |
| `AppShell` | `layout/AppShell.tsx` | Sidebar desktop plegable 240↔76px, topbar + bottom nav móvil (5 posiciones), tema y logout |
| `PageHeader` | `layout/PageHeader.tsx` | H1 + descripción + controles a la derecha |

Componentes específicos por dominio viven en `src/features/<dominio>/`:

- `features/panel/PanelSections.tsx`: `DiagnosticoHero`, `CapsulaCard`, `KpiCard`, `GraficasSection`, `DetallesSection`.
- `features/json/JsonViewer.tsx`: resaltado de sintaxis sin HTML inyectado.
- `components/charts/ExpenseDonut.tsx` y `components/charts/BudgetComparison.tsx`: gráficas SVG del Panel.

---

## 3. Cómo está armada cada página del Lote A

Todas las rutas siguen el mismo patrón:

```tsx
"use client";

const { data, isLoading, isError, estado, refetch } = useDemoResource(DEMO_*, 350);

if (isLoading) return <SkeletonDeLaPagina />;
if (isError)   return <ErrorState onRetry={refetch} />;
if (estado === "vacio" || !data) return <EmptyState ... />;
return <Contenido data={data} />;
```

### `/` — Inicio (`src/app/page.tsx`)

- Landing pública **sin `AppShell`**: header sticky con `Logo`, anclas `#beneficios` / `#confianza`, `CurrencyToggle`, botón de tema y CTAs.
- Hero de 12 columnas: badge, `display-lg`, descripción y dos botones (`/datos`, `/panel`).
- Tarjeta de vista previa: `SaludGauge` con `DEMO_ANALISIS.diagnostico.puntaje_salud`, badge `En observación`, mini KPIs que reaccionan a `ui.moneda`. Tiene su propio esqueleto y `ErrorState`.
- Sección **Beneficios** (3 tarjetas) y **Confianza** (enlace a `/json`) + footer.

### `/panel` — Panel de Resultados (`src/app/panel/page.tsx` + `features/panel/PanelSections.tsx`)

- `AppShell` + `PageHeader` con `HorizonToggle` y `CurrencyToggle`. `FACTOR_HORIZONTE` adapta los montos base mensuales a Diario/Semanal/Quincenal/Mensual igual que el prototipo.
- `DiagnosticoHero`: `SaludGauge size="sm"` + badge de perfil + probabilidad + `CapsulaCard` ámbar con CTA a `/presupuesto`.
- 5 `KpiCard` con `TooltipInfo`: Ingreso, Gastos totales, Ahorro estimado, Deuda/Ingreso y Esencial vs. No esencial.
- `GraficasSection`: `BudgetComparison` (barras presupuestado vs. gastado, normalizadas al máximo del conjunto) + `ExpenseDonut` (dona SVG con leyenda).
- `DetallesSection`: Patrones detectados, Hábitos positivos/de riesgo y Recomendaciones priorizadas con `Badge` por prioridad.
- `PanelSkeleton` cubre todas las filas de la grilla.

### `/presupuesto` — Presupuesto y Listas (`src/app/presupuesto/page.tsx`)

- `AppShell` + `PageHeader` con `CurrencyToggle`.
- Bloque 1: `BudgetRow` por categoría con badge de estado (`Dentro del límite`, `Cerca (88%)`, `Excedido (+16%)`) y barra de progreso.
- Bloque 2: tarjetas de deuda con moneda propia (`NIO` / `USD`); `Registrar abono` dispara `useToast`.
- Bloque 3: checklist interactiva de supermercado (`useState` local) + panel de conciliación OCR con totales planificado/real, conmutable desde `Subir foto de recibo`.
- Estados: `PresupuestoSkeleton`, `ErrorState`, `EmptyState`.

### `/json` — Resultado JSON (`src/app/json/page.tsx` + `features/json/JsonViewer.tsx`)

- `AppShell` + `PageHeader` con `Copiar JSON` (Clipboard API + toast) y `Descargar .json` (Blob).
- `JsonViewer` tokeniza `JSON.stringify(data, null, 2)` y pinta cada token con `<span>` (sin `dangerouslySetInnerHTML`).
- Panel lateral con estado HTTP `200 OK`, tiempo de respuesta, endpoint `POST /api/v1/analisis-financiero` y nota de integridad.
- Estados: `JsonSkeleton`, `ErrorState`, `EmptyState`.

---

## 4. Cómo probar los estados obligatorios

El puente `useDemoResource` lee un query param en el cliente:

| URL | Estado que muestra |
|---|---|
| `/panel` (sin param) | Shimmer de carga ~380 ms → datos demo |
| `/panel?estado=error` | `ErrorState` con botón **Reintentar** |
| `/panel?estado=vacio` | `EmptyState` con CTA a `/datos` |

Funciona igual en `/`, `/presupuesto` y `/json`. Para probar el **tema oscuro**, usa el botón de luna/sol del header o del sidebar (preferencia guardada en `localStorage` bajo `quantia-theme`, sin datos de sesión).

---

## 5. Checklist para conectar la API real (Lote B + integración final)

1. Completar `docs/openapi.yaml` y actualizar `src/types/api.ts` con los contratos exactos.
2. Agregar los endpoints restantes con `injectEndpoints` en `src/store/api/endpoints/` y definir `providesTags` / `invalidatesTags`.
3. En cada página, reemplazar `useDemoResource(DEMO_*)` por el hook de RTK Query correspondiente (`useGetAnalisisQuery`, `useGetPresupuestoQuery`, etc.) y quitar el `DEMO_*` import. El JSX de carga/error/vacío ya está listo.
4. En `/login`, despachar `setCredentials({ token, user: { userId, nombre, correo } })` y proteger las rutas privadas redirigiendo a `/login` si `state.auth.token === null`.
5. Ante un `401` de la API, limpiar credenciales (`clearCredentials`) y redirigir a `/login`. El `user_id` viaja implícito en el JWT; **nunca** se envía ni se mezclan datos entre usuarios.
6. Verificar `npm run lint` y `npm run build` antes de abrir PR.
