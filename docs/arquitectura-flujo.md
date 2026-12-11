# Análisis de Arquitectura y Flujo: "Quantia" (MVP Hackathon ONE G9)

**Subtítulo:** Asistente Inteligente de Salud y Educación Financiera Multimoneda  
**Sector:** Fintech / Educación Financiera / Billeteras Digitales  
**Equipo:** Equipo 32 — Hackathon ONE G9 (Alura + Oracle)

---

## 1. Visión del Producto (Preparado para Multi-Usuario, Multimoneda y 100 % Cloud-Native)

Aunque el objetivo inmediato es entregar un MVP funcional para el Hackathon, diseñamos **Quantia** desde el día 1 pensando en la realidad financiera de los usuarios latinoamericanos y en una arquitectura lista para escalar (tanto para uso personal B2C como integrable vía API en billeteras digitales B2B2C).

* **Aislamiento de Datos por Usuario (`user_id`):** Todas las entidades transaccionales, presupuestos, listas de compras, recibos y análisis históricos llevarán un identificador único de usuario (`user_id`). De este modo, el motor de Inteligencia Artificial y las consultas de evolución temporal jamás mezclarán los hábitos financieros de una persona con los de otra.
* **Núcleo Multimoneda Nativo (`NIO` ↔ `USD`):** En la práctica diaria, muchas personas reciben ingresos en moneda local (ej. Córdobas `C$`) pero pagan cuotas bancarias o compromisos en dólares (`USD $`). Cada movimiento o deuda almacenará su `moneda_origen`, `monto_origen` y la `tasa_cambio` vigente, normalizando automáticamente los totales para que el usuario alterne la vista global sin hacer conversiones manuales.
* **Ejecución Real en Tiempo Real (Sin Lógica Offline):** El frontend no ejecutará reglas financieras ni clasificaciones simuladas en el navegador. Cada operación (registro de movimientos, listas de supermercado, escaneo de recibos o diagnóstico de salud financiera) se procesa en vivo a través de nuestra API REST desplegada en **OCI Compute**, garantizando que la demostración refleje el funcionamiento real de toda la arquitectura. *(El botón «Probar con datos de ejemplo» de la pantalla inicial envía un conjunto real de movimientos al endpoint `POST /api/v1/analisis-financiero` para agilizar la prueba en vivo).*

---

## 2. El "Cerebro" (Rol de Ciencia de Datos: Clasificación ML, OCR y Salud Financiera)

Para transformar transacciones crudas en conocimiento accionable y evitar diagnósticos genéricos, el módulo de Ciencia de Datos se estructurará en cuatro componentes analíticos encadenados:

* **Clasificación Automática de Gastos e Ítems de Supermercado:** Entrenaremos un modelo supervisado en Python (Scikit-Learn + procesamiento de lenguaje natural sobre descripciones) capaz de categorizar tanto gastos individuales (*"Combustible Puma"*, *"Recibo de luz"*) como artículos dentro de una lista de supermercado (*"Arroz 10 lb"* → Alimentación, *"Cloro"* → Servicios/Hogar, *"Shampoo"* → Salud/Higiene) dentro de la taxonomía estándar del proyecto: *Vivienda, Alimentación, Transporte, Servicios, Salud, Educación, Entretenimiento, Suscripciones, Compras, Deudas, Ahorro/Inversión y Otros*.
* **Procesamiento Inteligente de Recibos (OCR + Clasificación Multi-Categoría):** Como módulo diferenciador del MVP, el servicio en FastAPI incorporará extracción óptica de texto (OCR) sobre fotos de recibos de supermercado para separar cada artículo con su precio, verificar la suma aritmética contra el total pagado y clasificar cada línea individualmente, conciliando lo planificado en la lista frente al gasto real.
* **Ingeniería de Atributos y Perfilamiento Financiero:** A partir de las transacciones clasificadas y los indicadores base del usuario (`ingreso_mensual`, `nivel_endeudamiento`, `frecuencia_ahorro` y `metodo_pago`), el modelo calculará ratios financieros clave (tasa de ahorro real, relación deuda/ingreso, proporción de gasto esencial vs. no esencial y margen libre) para clasificar el perfil financiero en **Saludable**, **En observación** o **En riesgo**, devolviendo siempre su `probabilidad` asociada.
* **Detección de Patrones y Motor de Recomendaciones Explicables:** Combinando la salida del modelo con reglas determinísticas auditables, el sistema identificará gastos recurrentes, suscripciones activas, gastos hormiga, días pico de consumo y variaciones mes a mes, generando recomendaciones priorizadas (*Alta, Media, Baja*) y una **Cápsula Educativa Financiera** adaptada al hallazgo principal del usuario.

---

## 3. Conexión con la API y Orquestación (Para el Equipo Backend)

Para que el frontend y cualquier aplicación externa puedan consumir el motor de Inteligencia Artificial de forma estandarizada, el Backend actuará como orquestador central siguiendo este flujo:

* **Endpoint Principal de Diagnóstico (`POST /api/v1/analisis-financiero`):** Recibe el contexto financiero del usuario (`ingreso_mensual`, `moneda`, `tasa_cambio`, `nivel_endeudamiento`, `frecuencia_ahorro`) junto con el arreglo de `transacciones`. Valida los datos de entrada, normaliza monedas, invoca al microservicio de ML, ejecuta las reglas de patrones/recomendaciones y devuelve un **JSON estricto** con `perfil_financiero`, `probabilidad`, `resumen_gastos`, `indicadores`, `patrones`, `habitos`, `recomendaciones` y `capsula_educativa`.
* **Endpoint de Clasificación Rápida (`POST /api/v1/transacciones/clasificar`):** Permite enviar un lote de descripciones (desde carga masiva por texto/CSV o desde el Planificador de Supermercado antes de pagar) para obtener su categoría sugerida y nivel de confianza en tiempo real.
* **Endpoint de Recibos (`POST /api/v1/recibos/procesar`):** Recibe la imagen del ticket (`multipart/form-data`), almacena el respaldo original en **OCI Object Storage** y devuelve al frontend la lista de productos categorizados para su confirmación antes de descontar el presupuesto.
* **Endpoints de Gestión Presupuestaria y Deudas (`/api/v1/presupuestos`, `/api/v1/deudas`, `/api/v1/listas-compras`):** Administran los topes por categoría, el registro de abonos a deudas (que actualizan automáticamente el ratio `nivel_endeudamiento`) y la consolidación de listas de compras confirmadas.
* **Persistencia en OCI Always Free (Requisito Obligatorio):** El backend y el servicio ML se desplegarán mediante contenedores en **OCI Compute**, los modelos entrenados (`.joblib`), datasets y fotos de recibos se almacenarán en **OCI Object Storage**, y el historial relacional se persistirá en **Oracle Autonomous Database**.

---

## 4. Interfaz de Consumo y Educación Financiera (Para el Equipo Frontend / UI-UX)

El frontend actúa exclusivamente como capa de presentación: envía las peticiones del usuario al backend en OCI, renderiza el JSON real devuelto por la API y permite inspeccionar la respuesta cruda del servidor para auditar la integración en tiempo real:

* **Inicio (`/`):** Presentación clara de la propuesta de valor, vista previa del medidor de salud financiera y accesos directos para iniciar el análisis o enviar datos de prueba al servidor.
* **Mis Datos (`/datos`):** Formulario guiado en 2 pasos (Paso 1: ingresos, deudas, frecuencia de ahorro y meta de fondo de emergencia; Paso 2: carga individual, pegado rápido de múltiples líneas o importación CSV con corrección manual de categoría).
* **Presupuesto y Listas (`/presupuesto`):** Módulo operativo donde el usuario define sus topes mensuales por categoría, gestiona sus **Compromisos de Deuda y Abonos** en moneda local o dólares, arma su **Lista de Supermercado Inteligente** o sube la foto de su recibo para conciliar contra el presupuesto.
* **Panel de Resultados (`/panel`):** Dashboard principal con selector de horizonte temporal (**Diario | Semanal | Quincenal | Mensual**), conmutador multimoneda (**NIO C$ | USD $**), velocímetro de puntaje (`0–100`), tarjetas KPI con **tooltips educativos (`?`)**, barras de *Presupuestado vs. Gastado Real*, detección de patrones, hábitos positivos/de riesgo y la **Cápsula Educativa IA**.
* **Movimientos (`/movimientos`):** Tabla filtrable por mes, categoría y método de pago (*Débito, Efectivo, Crédito, Transferencia*) con edición en línea.
* **Evolución (`/evolucion`):** Gráficas comparativas mes a mes de ingresos, gastos, ahorro acumulado y puntaje de salud financiera.
* **Resultado JSON (`/json`):** Inspector en vivo de la respuesta estructurada de la API en OCI con botones de *"Copiar"* y *"Descargar .json"*.

---

## 5. Detalles Tecnológicos y Estandarización del Stack

Para asegurar compatibilidad entre todos los integrantes y facilitar el despliegue en la nube de Oracle, el equipo trabajará bajo un stack unificado y ligero:

* **Entorno Común:** Repositorio único en **GitHub** (dividido en `/data-science`, `/backend-api`, `/ml-service`, `/frontend` y `/docs`), **VS Code / IntelliJ IDEA** como IDEs recomendados y **Docker / Docker Compose** para ejecutar todo el sistema sin problemas de versiones.
* **Ciencia de Datos e IA:** **Python 3.11+**, **Jupyter Notebook**, **Pandas** y **Scikit-Learn** para entrenar y serializar el modelo (`.joblib`), expuesto mediante **FastAPI + Pydantic** (incluyendo lectura OCR para recibos de supermercado).
* **Backend Core:** **Java 21 + Spring Boot 3** para la API REST, reglas de negocio multimoneda (`NIO` / `USD`), validaciones de entrada y documentación interactiva con **Swagger / OpenAPI**.
* **Frontend:** **React + TypeScript + Tailwind CSS** y **Recharts** para las gráficas de evolución y distribución de gastos en versión web y móvil.
* **Nube y Persistencia (100 % OCI Always Free):**
  * **OCI Compute:** Alojamiento de los contenedores de Frontend, Backend y ML.
  * **OCI Object Storage:** Almacenamiento del modelo `.joblib`, respaldos JSON e imágenes de recibos.
  * **Oracle Autonomous Database:** Persistencia relacional de usuarios, presupuestos, deudas, movimientos e historial de evolución.
* **Control de Acceso y Sesión:** Se descarta el almacenamiento local en el navegador (`localStorage`). Todas las sesiones operan mediante autenticación **JWT + Spring Security** conectadas directamente a **Oracle Autonomous Database**, dejando habilitada una cuenta de demostración preconfigurada en la base de datos para que los evaluadores ingresen y prueben el sistema completo en vivo sin fricción.

---

## 6. Diagramas de Arquitectura y Flujo del Sistema

### A. Arquitectura General de Despliegue 
![Arquitectura General de Despliegue en OCI](./diagramas/Arquitectura_General_Despliegue_OCI.png)

### B. Flujo Operativo End-to-End (De la Captura al Diagnóstico IA)
![Flujo Operativo End-to-End](./diagramas/flujo-end-to-end.png)


