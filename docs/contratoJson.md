# 📄 Contrato JSON — API REST Quantia (Backend)

**Proyecto:** Finance AI / Quantia — Hackathon ONE G9, Equipo 32  
**Versión:** v1.0 (Borrador para revisión de Data Science y Frontend)  
**Responsable:** Equipo Backend  
**Stack:** Java 21 + Spring Boot 3  
**Base:** `docs/arquitectura-flujo.md` y `DocsPersonales/Quantía_ Doc Colaborativo.txt`  
**Estado:** Pendiente de validación con Data Science y Frontend antes del Día 1 del cronograma backend

---

## 1. Alcance y versión

Este documento define el **contrato JSON** que el backend debe exponer para que Data Science (microservicio FastAPI) y Frontend (Next.js, rama `feat/frontend`) puedan desarrollar en paralelo sin bloqueos.

Cubre la **Fase 1 (MVP Core)** del Hackathon. Los endpoints marcados como *Fase 2* se incluyen como referencia por si el frontend ya los consume en la rama `feat/frontend`.

**Base URL (desarrollo local):** `http://localhost:8080/api/v1`  
**Base URL (producción OCI):** Definir al desplegar (variable de entorno `API_BASE_URL`)

**Content-Type:** `application/json` (excepto endpoints con archivos, que usan `multipart/form-data`)  
**Codificación:** UTF-8  
**Versión de API:** `/api/v1/`

---

## 2. Resumen de endpoints

| Método | Endpoint | Descripción | Fase |
|--------|----------|-------------|------|
| `GET` | `/api/v1/health` | Salud del backend y conectividad con `/ml-service` | 1 |
| `POST` | `/api/v1/auth/register` | Registro de usuario | 1* |
| `POST` | `/api/v1/auth/login` | Inicio de sesión (devuelve JWT) | 1* |
| `POST` | `/api/v1/analisis-financiero` | Diagnóstico financiero completo | 1 |
| `POST` | `/api/v1/transacciones/clasificar` | Clasificación rápida de descripciones | 1 |
| `POST` | `/api/v1/presupuestos` | CRUD de topes mensuales por categoría | 2 |
| `POST` | `/api/v1/deudas` | Registro de deudas y abonos | 2 |
| `POST` | `/api/v1/listas-compras` | Gestión de listas de supermercado | 2 |
| `POST` | `/api/v1/recibos/procesar` | OCR de recibos (imagen) | 2 |

\* Autenticación JWT incluida desde el inicio según el documento colaborativo (aunque la arquitectura base la sitúa en Fase 2). Se acuerda con el equipo si se activa en MVP o se deja modo invitado.

---

## 3. Modelos de datos compartidos

### 3.1 Transacción de entrada (`TransaccionEntrada`)

```json
{
  "descripcion": "string",
  "valor": 0.0,
  "fecha": "string (ISO 8601, opcional)",
  "metodo_pago": "string (opcional)",
  "categoria_usuario": "string (opcional, slug válido)",
  "moneda_origen": "string (opcional, default 'USD')",
  "monto_origen": "number (opcional)",
  "tasa_cambio": "number (opcional, default 1.0)"
}
```

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `descripcion` | string | Sí | Descripción del gasto/ingreso |
| `valor` | number | Sí | Monto en moneda de reporte |
| `fecha` | string | No | Fecha ISO 8601 (`YYYY-MM-DD`) |
| `metodo_pago` | string | No | `Débito`, `Efectivo`, `Crédito`, `Transferencia` |
| `categoria_usuario` | string | No | Si se envía, el backend respeta `origen_categoria: "manual"` |
| `moneda_origen` | string | No | Moneda original del movimiento (ej. `NIO`, `USD`) |
| `monto_origen` | number | No | Monto en moneda original |
| `tasa_cambio` | number | No | Tasa de cambio vigente al momento del movimiento |

### 3.2 Transacción clasificada (`TransaccionClasificada`)

```json
{
  "descripcion": "string",
  "valor": 0.0,
  "categoria": "string (slug)",
  "categoria_nombre": "string",
  "grupo": "string",
  "confianza": 0.0,
  "origen_categoria": "string (ml|manual)",
  "fecha": "string",
  "metodo_pago": "string"
}
```

### 3.3 Contexto del usuario (`ContextoUsuario`)

```json
{
  "user_id": "string (opcional)",
  "ingreso_mensual": 0.0,
  "nivel_endeudamiento": 0.0,
  "frecuencia_ahorro": "string",
  "moneda": "string (default 'USD')",
  "tasa_cambio": 1.0,
  "meta_fondo_emergencia": 0.0 (opcional)
}
```

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `user_id` | string | No | Aislamiento multi-usuario (Fase 2) |
| `ingreso_mensual` | number | Sí | Ingresos mensuales del usuario |
| `nivel_endeudamiento` | number | Sí | Porcentaje 0–100 |
| `frecuencia_ahorro` | string | Sí | Ej. `mensual`, `quincenal`, `esporadica` |
| `moneda` | string | No | Moneda de reporte (default `USD`) |
| `tasa_cambio` | number | No | Tasa de cambio para conversión |
| `meta_fondo_emergencia` | number | No | Monto objetivo de fondo de emergencia |

---

## 4. Detalle de endpoints

### 4.1 `GET /api/v1/health`

Verifica disponibilidad del backend y conectividad con el microservicio ML.

**Request:** sin cuerpo

**Response (200 OK):**
```json
{
  "status": "UP",
  "timestamp": "2026-12-24T10:00:00Z",
  "services": {
    "backend": "UP",
    "ml_service": "UP"
  }
}
```

**Response (503 Service Unavailable):**
```json
{
  "status": "DOWN",
  "timestamp": "2026-12-24T10:00:00Z",
  "services": {
    "backend": "UP",
    "ml_service": "DOWN"
  },
  "error": "ML service unreachable"
}
```

---

### 4.2 `POST /api/v1/analisis-financiero`

Endpoint principal. Recibe el contexto financiero y el arreglo de transacciones, invoca al microservicio ML, ejecuta reglas contables determinísticas y devuelve el diagnóstico completo.

**Request:**
```json
{
  "user_id": "usuario-demo-001",
  "ingreso_mensual": 1200.00,
  "nivel_endeudamiento": 35.0,
  "frecuencia_ahorro": "mensual",
  "moneda": "USD",
  "tasa_cambio": 1.0,
  "transacciones": [
    {
      "descripcion": "Supermercado La Colonia",
      "valor": 85.50,
      "fecha": "2026-12-01",
      "metodo_pago": "Débito",
      "categoria_usuario": null,
      "moneda_origen": "USD",
      "monto_origen": 85.50,
      "tasa_cambio": 1.0
    },
    {
      "descripcion": "Recibo de luz",
      "valor": 45.00,
      "fecha": "2026-12-05",
      "metodo_pago": "Transferencia",
      "categoria_usuario": null,
      "moneda_origen": "USD",
      "monto_origen": 45.00,
      "tasa_cambio": 1.0
    },
    {
      "descripcion": "Pago tarjeta de crédito",
      "valor": 200.00,
      "fecha": "2026-12-10",
      "metodo_pago": "Transferencia",
      "categoria_usuario": "deudas",
      "moneda_origen": "USD",
      "monto_origen": 200.00,
      "tasa_cambio": 1.0
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "perfil_financiero": "Saludable",
  "probabilidad": 0.87,
  "puntaje_salud": 78,
  "resumen_gastos": {
    "total_gastos_operativos": 130.50,
    "total_gastos_esenciales": 130.50,
    "total_gastos_no_esenciales": 0.0,
    "porcentaje_esencial": 100.0,
    "porcentaje_no_esencial": 0.0,
    "total_ahorro_registrado": 0.0,
    "total_deudas": 200.00,
    "origen_deuda": "transacciones"
  },
  "indicadores": {
    "margen_libre": 869.50,
    "tasa_ahorro_real": 0.0,
    "ratio_deuda_ingreso": 16.67,
    "ratio_esencial_vs_no_esencial": 100.0
  },
  "transacciones_clasificadas": [
    {
      "descripcion": "Supermercado La Colonia",
      "valor": 85.50,
      "categoria": "alimentacion",
      "categoria_nombre": "Alimentación",
      "grupo": "Gasto esencial",
      "confianza": 0.94,
      "origen_categoria": "ml"
    },
    {
      "descripcion": "Recibo de luz",
      "valor": 45.00,
      "categoria": "servicios",
      "categoria_nombre": "Servicios",
      "grupo": "Gasto esencial",
      "confianza": 0.91,
      "origen_categoria": "ml"
    },
    {
      "descripcion": "Pago tarjeta de crédito",
      "valor": 200.00,
      "categoria": "deudas",
      "categoria_nombre": "Deudas",
      "grupo": "Compromiso financiero (no operativo)",
      "confianza": 1.0,
      "origen_categoria": "manual"
    }
  ],
  "patrones": [
    {
      "tipo": "gasto_recurrente",
      "descripcion": "Servicios básicos detectados mensualmente",
      "prioridad": "Media"
    }
  ],
  "habitos": [
    {
      "tipo": "ausencia_ahorro",
      "descripcion": "No se registró ahorro ni inversión en el período",
      "prioridad": "Alta"
    }
  ],
  "recomendaciones": [
    {
      "prioridad": "Alta",
      "accion": "Destinar al menos 10% de los ingresos a ahorro o inversión",
      "justificacion": "Ausencia de ahorro detectada en el período analizado"
    },
    {
      "prioridad": "Media",
      "accion": "Revisar suscripciones activas para evitar gastos hormiga",
      "justificacion": "Patrón de gasto recurrente identificado"
    }
  ],
  "capsula_educativa": {
    "titulo": "La importancia del fondo de emergencia",
    "contenido": "Contar con un fondo de emergencia equivalente a 3-6 meses de gastos esenciales te protege ante imprevistos financieros.",
    "tipo": "ahorro"
  },
  "metadata": {
    "moneda_reporte": "USD",
    "total_transacciones": 3,
    "procesado_en": "2026-12-24T10:05:00Z",
    "version_api": "v1"
  }
}
```

**Reglas contables del backend (deben respetarse estrictamente):**

1. **Doble conteo:** `total_gastos_operativos` suma **solo** transacciones cuya categoría NO sea `deudas` ni `ahorro_inversion`.
2. **Ahorro/inversión:** se reporta aparte en `total_ahorro_registrado` (nunca como gasto operativo).
3. **Total deudas:**
   - Si existen transacciones en `deudas`, se usa su suma (`origen_deuda: "transacciones"`).
   - Si no existen transacciones en `deudas` y `nivel_endeudamiento > 0`, se estima como `ingreso_mensual * nivel_endeudamiento / 100` (`origen_deuda: "estimado_por_ratio"`).
   - Si no aplica ninguno, `total_deudas = 0.0` (`origen_deuda: "ninguno"`).
   - **Nunca se suman ambas fuentes.**
4. **Margen libre:** `margen_libre = ingreso_mensual - total_gastos_operativos - total_deudas`.
5. **Si `total_gastos_operativos == 0`**, los porcentajes de gasto esencial y no esencial devuelven `0.0`.
6. **Fondo de emergencia:** transferencias hacia la meta de fondo de emergencia se contabilizan como reserva acumulada, nunca como gasto operativo.

**Códigos de error posibles:**
- `400 Bad Request`: DTO inválido (ej. `ingreso_mensual <= 0`, `nivel_endeudamiento` fuera de 0–100, lista de transacciones vacía).
- `503 Service Unavailable`: Microservicio ML no disponible.

---

### 4.3 `POST /api/v1/transacciones/clasificar`

Recibe un lote de descripciones y devuelve la categoría sugerida, confianza y origen por línea.

**Request:**
```json
{
  "transacciones": [
    {
      "descripcion": "Combustible Puma",
      "valor": 30.00
    },
    {
      "descripcion": "Arroz 10 lb",
      "valor": 12.50
    },
    {
      "descripcion": "Shampoo",
      "valor": 8.00,
      "categoria_usuario": "salud"
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "resultados": [
    {
      "descripcion": "Combustible Puma",
      "valor": 30.00,
      "categoria_sugerida": "transporte",
      "categoria_nombre": "Transporte",
      "confianza": 0.96,
      "origen": "ml"
    },
    {
      "descripcion": "Arroz 10 lb",
      "valor": 12.50,
      "categoria_sugerida": "alimentacion",
      "categoria_nombre": "Alimentación",
      "confianza": 0.93,
      "origen": "ml"
    },
    {
      "descripcion": "Shampoo",
      "valor": 8.00,
      "categoria_sugerida": "salud",
      "categoria_nombre": "Salud",
      "confianza": 1.0,
      "origen": "manual"
    }
  ],
  "total_procesadas": 3
}
```

**Códigos de error:**
- `400 Bad Request`: Lista vacía o descripciones nulas.

---

### 4.4 `POST /api/v1/auth/register`

Registro de nuevo usuario (modo demo / Fase 1 según doc colaborativo).

**Request:**
```json
{
  "nombre": "string",
  "email": "string",
  "password": "string"
}
```

**Response (201 Created):**
```json
{
  "user_id": "uuid-generado",
  "email": "string",
  "mensaje": "Usuario registrado exitosamente"
}
```

---

### 4.5 `POST /api/v1/auth/login`

Inicio de sesión. Devuelve JWT para autenticación en requests posteriores (header `Authorization: Bearer <token>`).

**Request:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200 OK):**
```json
{
  "access_token": "jwt-token-string",
  "token_type": "Bearer",
  "expires_in": 3600,
  "user_id": "uuid-generado"
}
```

**Cuenta demo preconfigurada (seeder):**
- Email: `demo@quantia.com`
- Password: `demo123`
- `user_id`: `usuario-demo-001`

---

### 4.6 `POST /api/v1/presupuestos` (Fase 2)

Gestión de topes mensuales por categoría.

**Request:**
```json
{
  "user_id": "string",
  "categoria": "string (slug)",
  "monto_limite": 0.0,
  "moneda": "string (default 'USD')",
  "mes": "string (YYYY-MM)"
}
```

**Response (201 Created):**
```json
{
  "presupuesto_id": "uuid",
  "categoria": "string",
  "monto_limite": 0.0,
  "monto_gastado": 0.0,
  "saldo_disponible": 0.0,
  "mes": "string"
}
```

---

### 4.7 `POST /api/v1/deudas` (Fase 2)

Registro de deudas y abonos. Al registrar un abono, actualiza automáticamente el ratio `nivel_endeudamiento` del usuario.

**Request:**
```json
{
  "user_id": "string",
  "tipo": "string (prestamo|tarjeta|otro)",
  "monto_total": 0.0,
  "monto_abonado": 0.0,
  "moneda_origen": "string",
  "tasa_cambio": 1.0
}
```

**Response (201 Created):**
```json
{
  "deuda_id": "uuid",
  "saldo_pendiente": 0.0,
  "nivel_endeudamiento_actualizado": 0.0,
  "origen_deuda": "transacciones"
}
```

---

### 4.8 `POST /api/v1/listas-compras` (Fase 2)

Consolidación de listas de compra con presupuesto disponible en vivo.

**Request:**
```json
{
  "user_id": "string",
  "nombre_lista": "string",
  "items": [
    {
      "descripcion": "string",
      "categoria": "string (slug)",
      "precio_estimado": 0.0
    }
  ],
  "presupuesto_asignado": 0.0
}
```

**Response (201 Created):**
```json
{
  "lista_id": "uuid",
  "total_estimado": 0.0,
  "saldo_disponible": 0.0,
  "puede_confirmar": true,
  "items": [...]
}
```

---

### 4.9 `POST /api/v1/recibos/procesar` (Fase 2)

OCR de recibos. Imagen en `multipart/form-data`.

**Request (form-data):**
- `archivo`: archivo de imagen (jpg, png, pdf)
- `user_id`: string (opcional)

**Response (200 OK):**
```json
{
  "receipt_id": "uuid",
  "imagen_url": "string (OCI Object Storage)",
  "total_detectado": 0.0,
  "items": [
    {
      "descripcion": "string",
      "precio": 0.0,
      "categoria": "string (slug)",
      "categoria_nombre": "string"
    }
  ],
  "diferencia_total": 0.0,
  "requiere_confirmacion": true
}
```

---

## 5. Formato de errores estandarizado

Todos los errores del backend devuelven JSON con esta estructura (`@RestControllerAdvice`):

```json
{
  "timestamp": "2026-12-24T10:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Descripción legible del error",
  "path": "/api/v1/analisis-financiero",
  "details": [
    {
      "campo": "ingreso_mensual",
      "mensaje": "debe ser mayor a cero"
    }
  ]
}
```

| Código | Significado |
|--------|-------------|
| `400` | Solicitud inválida (validación de DTO falló) |
| `404` | Recurso no encontrado |
| `503` | Servicio no disponible (microservicio ML caído, OCI sin respuesta) |

---

## 6. Taxonomía estándar de categorías (12 slugs)

Todas las claves JSON y slugs van en **minúsculas sin tildes**.

| Slug (API / JSON) | Nombre visible | Grupo contable |
|-------------------|----------------|----------------|
| `vivienda` | Vivienda | Gasto esencial |
| `alimentacion` | Alimentación | Gasto esencial |
| `transporte` | Transporte | Gasto esencial |
| `servicios` | Servicios | Gasto esencial |
| `salud` | Salud | Gasto esencial |
| `educacion` | Educación | Gasto esencial |
| `entretenimiento` | Entretenimiento (equivale a "Ocio") | Gasto no esencial |
| `suscripciones` | Suscripciones | Gasto no esencial |
| `compras` | Compras | Gasto no esencial |
| `deudas` | Deudas | Compromiso financiero (no operativo) |
| `ahorro_inversion` | Ahorro / Inversión | Reserva acumulada (no gasto) |
| `otros` | Otros | Gasto no esencial |

**Perfiles financieros:** `Saludable`, `En observación`, `En riesgo`  
**Puntaje:** 0–100  
**Prioridades de recomendación:** `Alta`, `Media`, `Baja`

---

## 7. Notas de integración para Data Science y Frontend

### Para Data Science (microservicio FastAPI)
- Exponer internamente `/predict` y `/classify` con contratos compatibles con los DTOs del backend.
- Serializar modelo en `.joblib` y subir a **OCI Object Storage**.
- El backend llama a FastAPI mediante `RestClient` con timeouts controlados y fallback seguro.
- Modelo de perfilamiento: `modelo_quantia_v1.joblib`.

### Para Frontend (Next.js, rama `feat/frontend`)
- El frontend ya tiene implementados consumidores para `/api/v1/analisis-financiero` y `/api/v1/transacciones/clasificar` en `frontend/src/store/api/endpoints/analisisApi.ts` y tipos en `frontend/src/types/api.ts`.
- Los tipos de respuesta deben coincidir con este contrato. Si hay discrepancias entre `types/api.ts` y este documento, se prioriza este documento y se actualiza el frontend.
- Habilitar **CORS** en el backend para el dominio del frontend (OCI Compute).
- El botón **"Probar con datos de ejemplo"** envía un lote real de transacciones anonimizadas a `POST /api/v1/analisis-financiero`.
- La pestaña **Resultado JSON** (`/json`) inspecciona la respuesta cruda del servidor.

### Para Backend (este equipo)
- Antes del Día 1: validar este contrato con Data Science y Frontend.
- Implementar Swagger/OpenAPI para documentación interactiva (`/swagger-ui.html` o `/v3/api-docs`).
- Mantener `openapi.yaml` actualizado en `docs/openapi.yaml`.

---

## 8. Pendientes / decisiones abiertas

| Ítem | Estado | Notas |
|------|--------|-------|
| Contrato JSON exacto de `/api/v1/analisis-financiero` | Pendiente de validación | Revisar con Data Science y Frontend antes del Día 1 |
| Autenticación JWT en MVP o modo invitado | Pendiente | Doc colaborativo dice JWT desde el inicio; arquitectura dice Fase 2 |
| Base de datos: Oracle Autonomous DB vs PostgreSQL | Pendiente | Definir antes del Hito 1 |
| Multimoneda: manejo de tasas compra/venta y comisiones | Pendiente | Ver nota [a] del doc colaborativo |
| Motor local en frontend vs solo API en vivo | Pendiente | Ver nota [b] del doc colaborativo |

---

> **Cómo usar este documento:** Compartirlo con los equipos de Data Science y Frontend. Cualquier cambio en los campos, nombres de endpoints o estructura JSON debe acordarse por escrito y actualizarse aquí antes de implementar código.