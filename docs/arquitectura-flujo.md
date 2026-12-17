# Análisis de Arquitectura y Flujo: "Quantia" (Hackathon ONE G9)

**Subtítulo:** Asistente Inteligente de Salud y Educación Financiera  
**Sector:** Fintech / Educación Financiera / Billeteras Digitales  
**Equipo:** Equipo 32 — Hackathon ONE G9 (Alura + Oracle)  
**Estado actual:** Fase de diseño y estructura inicial (sin código implementado aún)

> **Alcance por fases:** Este documento separa explícitamente **Fase 1 (MVP Core)** —compromiso obligatorio del Hackathon— de **Fase 2 (Roadmap / Diferenciadores Plus)** para proteger la entrega principal y alinear a Backend, Frontend y Ciencia de Datos.

---

## 1. Visión del Producto y Alcance

Aunque el objetivo inmediato es entregar un MVP funcional para el Hackathon, diseñamos **Quantia** pensando en la realidad financiera de los usuarios latinoamericanos y en una arquitectura preparada para escalar (uso personal B2C o integración vía API en billeteras digitales B2B2C).

### Fase 1 — MVP Core (Obligatorio)
- **Ejecución Real vía API (Sin Lógica Offline):** El frontend no ejecuta reglas financieras ni clasificaciones simuladas en el navegador. Cada operación se procesa en vivo contra nuestra API REST desplegada en **OCI Compute**. *(El botón «Probar con datos de ejemplo» envía un lote real de transacciones anonimizadas al endpoint `POST /api/v1/analisis-financiero` para agilizar la demo. Los datos mock locales solo pueden usarse durante desarrollo aislado contra `docs/openapi.yaml`, nunca como lógica productiva).*
- **Contrato Preparado para Multi-Usuario (`user_id` opcional):** Aunque la API de Fase 1 es *stateless* (sin muro de login ni `localStorage`), el esquema acepta `user_id` opcional para aislar registros en Fase 2 sin romper compatibilidad.
- **Compatibilidad con la Guía Oficial:** El endpoint principal acepta el payload base del Hackathon (`ingreso_mensual`, `nivel_endeudamiento`, `frecuencia_ahorro` y `transacciones` con `descripcion` y `valor`).

### Fase 2 — Roadmap / Diferenciadores Plus
- **Aislamiento Multi-Usuario Persistente:** Autenticación con **JWT + Spring Security** conectada a **Oracle Autonomous AI Database**, con una cuenta demo preconfigurada para evaluadores.
- **Núcleo Multimoneda Nativo (`NIO` ↔ `USD`):** Cada movimiento o deuda almacenará `moneda_origen`, `monto_origen` y `tasa_cambio` para normalizar totales en vivo sin conversiones manuales.
- **Módulos Operativos Extendidos:** Presupuestos por categoría, gestión de compromisos/abonos de deuda, listas de supermercado inteligentes y escaneo OCR de recibos.

---

## 2. El "Cerebro" (Rol de Ciencia de Datos y ML)

Para transformar transacciones crudas en conocimiento accionable, el módulo de Ciencia de Datos se estructura en **tres componentes analíticos en Fase 1** y **un cuarto componente planificado para Fase 2**:

1. **Clasificación Automática de Gastos *(Fase 1)*:** Modelo supervisado en Python (**Scikit-Learn** + `TfidfVectorizer` con n-gramas sobre descripciones en español) serializado en `.joblib` para categorizar gastos (*"Combustible Puma"*, *"Recibo de luz"*, *"Supermercado La Colonia"*) y artículos sueltos (*"Arroz 10 lb"* → `alimentacion`, *"Cloro"* → `servicios`, *"Shampoo"* → `salud`) dentro de la taxonomía estándar de 12 slugs.
2. **Ingeniería de Atributos y Perfilamiento Financiero *(Fase 1)*:** A partir de las transacciones clasificadas y el contexto del usuario (`ingreso_mensual`, `nivel_endeudamiento`, `frecuencia_ahorro`), el sistema calcula ratios clave (margen libre, ahorro registrado, relación deuda/ingreso y gasto esencial vs. no esencial) y clasifica el perfil en **`Saludable`**, **`En observación`** o **`En riesgo`**, devolviendo su `probabilidad` y un puntaje (`0–100`).
3. **Detección de Patrones y Recomendaciones Explicables *(Fase 1)*:** Combinando la salida del modelo con reglas determinísticas auditables, detecta suscripciones, gastos recurrentes, concentración de gasto no esencial y ausencia de ahorro, generando recomendaciones priorizadas (`Alta`, `Media`, `Baja`) y una **Cápsula Educativa Financiera**.
4. **Procesamiento de Recibos con OCR *(Fase 2)*:** Extracción óptica de texto sobre fotos de recibos de supermercado para separar artículos/precios, validar la suma contra el total pagado y clasificar cada línea individualmente.

### Taxonomía Estándar (12 Categorías Oficiales)

Las claves JSON y slugs van en **minúsculas sin tildes**; las etiquetas legibles de interfaz y enumeraciones (`"En observación"`, `"Débito"`, `"Crédito"`) conservan tildes en UTF-8.

| Slug (API / JSON) | Nombre visible | Grupo contable |
|---|---|---|
| `vivienda` | Vivienda | Gasto esencial |
| `alimentacion` | Alimentación | Gasto esencial |
| `transporte` | Transporte | Gasto esencial |
| `servicios` | Servicios | Gasto esencial |
| `salud` | Salud | Gasto esencial |
| `educacion` | Educación | Gasto esencial |
| `entretenimiento` | Entretenimiento *(equivale a "Ocio")* | Gasto no esencial |
| `suscripciones` | Suscripciones | Gasto no esencial |
| `compras` | Compras | Gasto no esencial |
| `deudas` | Deudas | Compromiso financiero (no operativo) |
| `ahorro_inversion` | Ahorro / Inversión | Reserva acumulada (no gasto) |
| `otros` | Otros | Gasto no esencial |

*(Conceptos como higiene o limpieza del hogar se mapean a `salud` y `servicios` mediante palabras clave del modelo, no como categorías separadas).*

### Transparencia de Datos y Validación ML
- El dataset sintético/curado en español se documenta en `/data-science` con limpieza de texto (minúsculas, tildes, ruido comercial), balanceo de clases y validación cruzada (matriz de confusión, Precision, Recall y F1-Score).
- **Privacidad:** Nunca se suben hojas de cálculo ni movimientos bancarios reales personales al repositorio; todos los ejemplos y datasets son sintéticos o anonimizados.
- **Desbloqueo temprano:** `/ml-service` expone inicialmente una versión v0 *baseline* con el contrato definitivo para que Backend integre desde el inicio mientras se entrena y sube el artefacto `.joblib` definitivo.

---

## 3. Contrato de API y Orquestación (Equipo Backend)

El backend en **Spring Boot 3** actúa como orquestador central, validando entradas (`@Valid`), aplicando reglas contables determinísticas y exponiendo errores JSON uniformes mediante `@RestControllerAdvice` (`400`, `404`, `503`). El contrato formal vive en [`./openapi.yaml`](./openapi.yaml).

### Endpoints Fase 1 — MVP Core
- **`GET /api/v1/health`:** Verifica disponibilidad del backend y conectividad con `/ml-service`.
- **`POST /api/v1/analisis-financiero`:** Recibe `ingreso_mensual`, `nivel_endeudamiento` (porcentaje `0–100`), `frecuencia_ahorro`, `moneda` opcional (default `USD`), `user_id` opcional y el arreglo `transacciones` (`descripcion`, `valor`, y opcionales `fecha`, `metodo_pago`, `categoria_usuario`). Si se envía `categoria_usuario`, el backend la respeta (`origen_categoria: "manual"`). Devuelve JSON estricto con `perfil_financiero`, `probabilidad`, `puntaje_salud`, `resumen_gastos`, `transacciones_clasificadas`, `indicadores`, `patrones`, `habitos`, `recomendaciones` y `capsula_educativa`.
- **`POST /api/v1/transacciones/clasificar`:** Recibe un lote de descripciones (`valor` opcional en este endpoint) y devuelve la categoría sugerida, confianza y origen por línea.

### Regla Contable contra Doble Conteo
- `total_gastos_operativos` suma **solo** transacciones cuya categoría no sea `deudas` ni `ahorro_inversion`.
- `ahorro_inversion` se reporta aparte en `total_ahorro_registrado` (nunca se suma como gasto operativo).
- Para `total_deudas`:
  - Si existen transacciones en `deudas`, se usa su suma (`origen_deuda: "transacciones"`).
  - Si no existen transacciones en `deudas` y `nivel_endeudamiento > 0`, se estima como `ingreso_mensual * nivel_endeudamiento / 100` (`origen_deuda: "estimado_por_ratio"`).
  - Si no aplica ninguno, `total_deudas = 0.0` (`origen_deuda: "ninguno"`).
  - **Nunca se suman ambas fuentes.**
- `margen_libre = ingreso_mensual - total_gastos_operativos - total_deudas`.
- Si `total_gastos_operativos == 0`, los porcentajes de gasto esencial y no esencial devuelven `0.0`.

### Endpoints Fase 2 — Roadmap
- `POST /api/v1/recibos/procesar` *(multipart/form-data)*: Guarda la imagen en **OCI Object Storage**, ejecuta OCR y devuelve ítems categorizados para confirmación antes de descontar presupuesto.
- `/api/v1/presupuestos`, `/api/v1/deudas`, `/api/v1/listas-compras`: Gestión de topes mensuales, abonos multimoneda y consolidación de listas de compra en **Oracle Autonomous AI Database**.

---

## 4. Interfaz de Consumo y Educación Financiera (Equipo Frontend / UI-UX)

El frontend actúa únicamente como capa de presentación: consume la API REST y renderiza el JSON real devuelto por el servidor.

### Pantallas Fase 1 — MVP Core
- **Inicio (`/`):** Propuesta de valor, vista previa del medidor de salud financiera y accesos directos (*"Analizar mis finanzas"* y *"Probar con datos de ejemplo"*).
- **Mis Datos (`/datos`):** Formulario de ingresos, `nivel_endeudamiento` (%), frecuencia de ahorro y captura de transacciones (individual) con corrección manual de categoría (`categoria_usuario`).
- **Panel de Resultados (`/panel`):** Velocímetro de puntaje (`0–100`), badge de perfil (`Saludable`, `En observación`, `En riesgo`), tarjetas KPI con tooltips educativos (`?`), gráficas de distribución de gastos, patrones, hábitos y **Cápsula Educativa**.
- **Resultado JSON (`/json`):** Inspector en vivo de la respuesta cruda del servidor con botones de *"Copiar"* y *"Descargar .json"*.

### Pantallas y Capacidades Fase 2 — Roadmap
- **Carga masiva CSV / pegado rápido** en `/datos`.
- **Presupuesto y Listas (`/presupuesto`):** Topes por categoría, deudas/abonos multimoneda (`NIO C$` | `USD $`), Lista de Supermercado Inteligente y subida de foto de recibo.
- **Movimientos (`/movimientos`):** Tabla filtrable con edición en línea y método de pago.
- **Evolución (`/evolucion`):** Gráficas históricas mes a mes respaldadas en **Oracle Autonomous AI Database**.

---

## 5. Stack Tecnológico, Monorepo y Despliegue en OCI

### Estructura Inicial del Repositorio

```text
quantia/
├── data-science/        # Notebooks EDA, dataset sintético anonimizado y entrenamiento (.joblib)
├── ml-service/          # Microservicio FastAPI + Pydantic (/predict, /classify; OCR en Fase 2)
├── backend-api/         # API REST Java 21 + Spring Boot 3 (orquestación, validaciones, Swagger)
├── frontend/            # App web React + TypeScript + Tailwind CSS + Recharts
└── docs/                # arquitectura-flujo.md, openapi.yaml, Design.md y diagramas/
```

### Estandarización del Stack
- **Entorno común:** Monorepo en GitHub (ramas `main` y `develop`), **VS Code / IntelliJ IDEA** y **Docker / Docker Compose** para ejecución reproducible.
- **Ciencia de Datos e IA:** **Python 3.11+**, **Jupyter Notebook**, **Pandas**, **Scikit-Learn**, **FastAPI + Pydantic**.
- **Backend Core:** **Java 21 + Spring Boot 3**, **Swagger / OpenAPI**, `RestClient` con timeouts controlados hacia `/ml-service` y SDK de OCI para Object Storage.
- **Frontend:** **React + TypeScript + Tailwind CSS** y **Recharts**.
- **Control de Acceso y Sesión:**
  - *Fase 1 (MVP Core):* Sin `localStorage` ni login obligatorio; API *stateless* para pruebas directas en vivo.
  - *Fase 2 (Roadmap):* Autenticación **JWT + Spring Security** conectada a **Oracle Autonomous AI Database** con cuenta demo preconfigurada.

### Infraestructura en OCI Always Free
Para evitar sorpresas al desplegar, el diseño contempla los límites vigentes de **Oracle Cloud Always Free**:
- **OCI Compute (Ampere A1 ARM):** hasta **1,500 OCPU-horas y 9,000 GB-horas/mes** (equivalente a **2 OCPUs y 12 GB de RAM** totales). Albergará `frontend` (estático vía Nginx), `backend-api` y `ml-service` detrás de un proxy inverso con HTTPS/CORS. *(Nota: las 2 VMs AMD `VM.Standard.E2.1.Micro` tienen solo 1 GB de RAM cada una y no alcanzan para correr el stack completo en un solo host).*
- **Block Volume:** **200 GB** combinados en la región principal (incluyendo ~50 GB de volumen de arranque por cada VM).
- **OCI Object Storage:** **20 GB** combinados y **50,000 solicitudes API/mes** en cuentas Always Free-only (almacenamiento del modelo `.joblib`, datasets anonimizados y, en Fase 2, fotos de recibos).
- **Oracle Autonomous AI Database *(Fase 2)*:** hasta 2 bases de **20 GB** cada una (máximo 30 sesiones simultáneas); **se detienen automáticamente tras 7 días de inactividad** y requieren Oracle Wallet para conexiones SQL*Net.

---

## 6. Diagramas de Arquitectura y Flujo del Sistema

*(Las imágenes deben actualizarse para reflejar el alcance de Fase 1 vs. Fase 2: ubicar el Frontend dentro del host/proxy inverso de OCI Compute en el Diagrama A y retirar la etiqueta literal `Text` y marcar las ramas opcionales de Fase 2 en el Diagrama B).*

### A. Arquitectura General de Despliegue
![Arquitectura General de Despliegue en OCI](./diagramas/Arquitectura_General_Despliegue_OCI.png)

### B. Flujo Operativo End-to-End (De la Captura al Diagnóstico IA)
![Flujo Operativo End-to-End](./diagramas/flujo-end-to-end.png)
