# Frontend — Quantia

> **Equipo 32 · Hackathon ONE G9 (Alura + Oracle)**  
> Rama de trabajo: `feat/frontend` · Solo capa de presentación (el backend y el servicio ML viven en otros módulos del repo).

Este documento explica **cómo se creó el proyecto**, **qué stack usa** y **qué contiene cada carpeta** para que todo el equipo trabaje con el mismo criterio.

> 📘 **Guía de trabajo del equipo:** [`docs/ARQUITECTURA-FRONTEND.md`](docs/ARQUITECTURA-FRONTEND.md) detalla la división equilibrada de las 8 pantallas entre 2 personas, el catálogo de componentes reutilizables y cómo está armada cada página (incluidos skeletons, estados vacíos y de error).

---

## 1. Cómo se creó el proyecto

Se generó la base con el scaffold oficial de Next.js y luego se adaptó a las decisiones del equipo:

```bash
# 1) Rama nueva desde main
git checkout -b feat/frontend

# 2) Scaffold (generado en temporal y copiado a frontend/ porque ya existía src/ con .gitkeep)
npx create-next-app@latest . \
  --ts --tailwind --app --src-dir --eslint --use-npm \
  --no-turbopack --import-alias "@/*" --yes

# 3) Dependencias del estado y visualización (según docs/arquitectura-flujo.md)
npm install @reduxjs/toolkit react-redux recharts lucide-react
```

**Versiones instaladas** (ver `package.json`): Next.js 16.x (App Router), React 19, TypeScript 5, Tailwind CSS 4, Redux Toolkit + RTK Query, Recharts y Lucide Icons.

### Decisiones ya aplicadas en el código base

| Archivo | Qué se configuró |
|---|---|
| `src/app/layout.tsx` | `lang="es"`, metadatos de Quantia, fuentes **Plus Jakarta Sans** y **IBM Plex Mono** (`next/font/google`), y `<Providers>` dentro de `<Suspense>` (requerido por el prerender de Next 16 con Cache Components) |
| `src/app/providers.tsx` | Client component que crea **una instancia del store por montaje/petición** (`useState` lazy) para no compartir JWT entre requests de SSR |
| `src/app/globals.css` | Tokens de Tailwind v4 alineados al `DESIGN.md` de Stitch: paleta, escala tipográfica, grilla de 8px, radios, motion, `.skeleton-shimmer` y `prefers-reduced-motion` |
| `src/store/index.ts` | `configureStore` con `auth`, `ui` y el reducer/middleware de `quantiaApi` + `setupListeners` (refetch al enfocar/ Reconectar) |
| `src/store/api/quantiaApi.ts` | `createApi` con `fetchBaseQuery` apuntando a `NEXT_PUBLIC_API_URL` y `prepareHeaders` que inyecta `Bearer <JWT>` **desde memoria** |
| `src/store/api/tags.ts` | `tagTypes` para invalidar caché entre endpoints relacionados |
| `src/store/slices/authSlice.ts` | JWT + `user_id` + perfil en memoria (sin `localStorage`, según doc §5) |
| `src/store/slices/uiSlice.ts` | Moneda (`NIO \| USD`) y horizonte (`Diario \| Semanal \| Quincenal \| Mensual`) |
| `src/store/hooks.ts` | `useAppDispatch` / `useAppSelector` tipados |
| `.env.example` | Plantilla con `NEXT_PUBLIC_API_URL` |

> **Regla de oro:** el caché de RTK Query es la única fuente de verdad de los datos del servidor. **Nunca** se copian respuestas de la API a un slice de Redux. En `auth` y `ui` solo vive estado de sesión y de interfaz.

---

## 2. Estructura de carpetas

```text
frontend/
├── public/                       # Assets estáticos servidos tal cual
│   │                             #   logo/isotipo Quantia, ilustraciones, favicon, imágenes de estados vacíos
│   └── (svgs del scaffold)       #   reemplazar por assets propios antes de la demo
│
├── src/
│   ├── app/                      # Next.js App Router: CADA carpeta = una ruta URL
│   │   ├── layout.tsx            #   Layout raíz (fuentes, metadatos, Providers)
│   │   ├── providers.tsx         #   Redux Provider + setupListeners
│   │   ├── globals.css           #   Tailwind + tokens de diseño Quantia
│   │   ├── page.tsx              # ✅ /        → Inicio (hero, preview del gauge, CTAs, "Probar con datos de ejemplo")
│   │   ├── login/                # 🟡 /login   → Login + acceso con cuenta demo (Lote B)
│   │   ├── datos/                # 🟡 /datos   → Formulario guiado en 2 pasos (Lote B)
│   │   ├── presupuesto/          # ✅ /presupuesto → Topes, deudas/abonos, lista de supermercado + OCR
│   │   ├── panel/                # ✅ /panel   → Dashboard: gauge, KPIs, barras, dona, patrones, cápsula educativa
│   │   ├── movimientos/          # 🟡 /movimientos → Tabla filtrable con edición en línea (Lote B)
│   │   ├── evolucion/            # 🟡 /evolucion → Gráficas comparativas mes a mes (Lote B)
│   │   └── json/                 # ✅ /json    → Inspector de la respuesta real de la API (copiar / descargar .json)
│   │                             #   ✅ = implementado en esta sesión · 🟡 = base lista, page.tsx pendiente (ver guía)
│   │
│   ├── components/               # Componentes reutilizables sin lógica de dominio
│   │   ├── ui/                   #   Button, Input, Card, Badge, Chip, Tooltip educativo (?), Skeleton, Toast, SelectorSegmentado, CurrencyToggle
│   │   └── layout/               #   Sidebar, Topbar, AppShell, UserMenu, BottomNav (mobile), Header del panel
│   │
│   ├── features/                 # Componentes por pantalla/dominio (composan las rutas de app/)
│   │   ├── auth/                 #   LoginForm, DemoAccess, SessionGuard (redirección a /login si no hay JWT)
│   │   ├── inicio/               #   Hero, BeneficiosCard, GaugePreview
│   │   ├── datos/                #   Stepper, PerfilForm, MovimientosLoader (carga individual/pegado/CSV), TablaCategorias
│   │   ├── presupuesto/          #   PresupuestoCategorias, DeudasAbonos, ListaSupermercado, ConciliacionRecibo
│   │   ├── panel/                #   SaludGauge, KpiRow, PresupuestoBarras, DistribucionDona, Patrones, Habitos, Recomendaciones, CapsulaEducativa
│   │   ├── movimientos/          #   FiltrosMovimientos, TablaMovimientos, FilaEditable
│   │   ├── evolucion/            #   GraficaIngresosGastos, GraficaAhorro, GraficaPuntaje
│   │   └── json/                 #   JsonViewer, RespuestaMeta (endpoint, status, tiempo)
│   │
│   ├── store/                    # Redux Toolkit + RTK Query
│   │   ├── index.ts              #   makeStore, RootState, AppDispatch
│   │   ├── hooks.ts              #   useAppDispatch / useAppSelector
│   │   ├── slices/               #   authSlice (token en memoria + user_id), uiSlice (moneda, horizonte, toasts)
│   │   └── api/
│   │       ├── quantiaApi.ts     #   createApi + baseQuery con JWT (punto único de acceso a OCI)
│   │       ├── tags.ts           #   tagTypes para invalidación cruzada
│   │       └── endpoints/        #   authApi, analisisApi, transaccionesApi, presupuestosApi,
│   │                             #   deudasApi, listasApi, recibosApi, evolucionApi (injectEndpoints)
│   │
│   ├── hooks/                    # Hooks propios reutilizables (useMoneda, useHorizonte, useToast, useDebounce)
│   ├── lib/                      # Funciones puras y constantes (formato NIO/USD, fechas, taxonomía de categorías, helpers de JSON)
│   ├── types/                    # Interfaces TypeScript del dominio y contratos estrictos del JSON de la API
│   └── pages/ , services/        # Carpetas vacías heredadas del scaffold original del repo; se migran/eliminan al iniciar el desarrollo
│
├── .env.example                  # Plantilla de variables de entorno (NO commitear .env)
├── .gitignore                    # Ignora node_modules, .next, .env* (excepto .env.example), etc.
├── eslint.config.mjs             # Reglas ESLint de Next.js + TypeScript
├── next.config.ts                # Configuración de Next.js
├── next-env.d.ts                 # Generado por Next.js (no editar)
├── package.json / package-lock.json
├── tsconfig.json                 # strict: true, alias "@/*" → "./src/*"
└── README.md                     # Este archivo
```

---

## 3. Rutas y su correspondencia con la documentación

Las rutas reproducen exactamente las definidas en `docs/arquitectura-flujo.md` (sección 4), más `/login`:

| Ruta | Pantalla | Endpoints involucrados (orientativo) |
|---|---|---|
| `/login` | Acceso JWT + cuenta demo | `POST /api/v1/auth/login` |
| `/` | Inicio | `POST /api/v1/analisis-financiero` (botón "Probar con datos de ejemplo") |
| `/datos` | Mis Datos (2 pasos) | `POST /api/v1/transacciones/clasificar` |
| `/presupuesto` | Presupuesto, deudas, listas, recibos | `/api/v1/presupuestos`, `/api/v1/deudas`, `/api/v1/listas-compras`, `POST /api/v1/recibos/procesar` |
| `/panel` | Panel de resultados | `POST /api/v1/analisis-financiero` |
| `/movimientos` | Movimientos | `/api/v1/transacciones` |
| `/evolucion` | Evolución | `/api/v1/analisis-financiero` (histórico) o endpoint de evolución |
| `/json` | Inspector JSON | Última respuesta real de la API |

> Los paths definitivos se ajustan cuando el equipoBackend publique `docs/openapi.yaml` (hoy vacío).

---

## 4. Convenciones de trabajo

1. **Server state → RTK Query.** Cada endpoint se declara con `injectEndpoints` en `src/store/api/endpoints/` y usa `tagTypes` para invalidar lo que cambia (ej. registrar un abono invalida `Deudas`, `Analisis` y `Evolucion`).
2. **UI state → `uiSlice` o query params.** Moneda y horizonte son globales; si se guardan en la URL, el dashboard queda compartible.
3. **Sesión → `authSlice`.** Token en memoria (o cookie HTTP-only si el backend la habilita). Al recibir `401`, limpiar credenciales y redirigir a `/login`. Toda petición lleva `user_id` implícito del token; **jamás** mezclar datos de usuarios.
4. **Sin lógica financiera en el navegador.** Clasificación, ratios, perfil y recomendaciones llegan calculados desde OCI. El frontend solo renderiza el JSON y ofrece estados claros de carga, vacío y error.
5. **Estados obligatorios** en cada pantalla: skeleton (no spinner genérico), vacío con CTA, error con "Reintentar", y toasts de confirmación.
6. **Diseño**: tokens de `globals.css`, spacing base 8px, tipografía Plus Jakarta Sans (IBM Plex Mono solo para `/json`), animaciones suaves respetando `prefers-reduced-motion`.

---

## 5. Comandos

```bash
cd frontend
cp .env.example .env.local   # configurar NEXT_PUBLIC_API_URL
npm install
npm run dev                  # http://localhost:3000
npm run build                # build de producción
npm run start                # servir el build
npm run lint                 # ESLint
```

---

## 6. Pendientes para el equipo

- [ ] Publicar `docs/openapi.yaml` y generar tipos en `src/types/` a partir del contrato real.
- [ ] Completar `src/store/api/endpoints/` con los endpoints definitivos e invalidaciones por tags.
- [ ] Implementar `SessionGuard`, `AppShell` y el manejo de `401` / expiración de JWT.
- [x] Alinear tokens de `globals.css` con el sistema de diseño exportado (`design/stitch/quantia_sistema_de_dise_o.md`).
- [x] Componentes base reutilizables, `AppShell` y pantallas del **Lote A** (`/`, `/panel`, `/presupuesto`, `/json`).
- [ ] Implementar las 4 pantallas del **Lote B** (`/login`, `/datos`, `/movimientos`, `/evolucion`) según `docs/ARQUITECTURA-FRONTEND.md`.
- [ ] Reemplazar `useDemoResource` + `DEMO_*` por los hooks definitivos de RTK Query.
- [ ] Reemplazar assets del scaffold en `public/` por el isotipo e ilustraciones de Quantia.
