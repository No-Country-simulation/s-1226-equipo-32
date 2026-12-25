# 📘 Documentación del Hito 1 — Setup, Base de Datos y Arquitectura Base

**Proyecto:** Quantia — Finance AI (Hackathon ONE G9, Equipo 32)  
**Rama:** `feat/backend-hito1-setup`  
**Responsable:** Equipo Backend  
**Stack:** Java 21, Spring Boot 3, Maven, PostgreSQL, Docker  
**Estado:** ✅ Completado (listo para revisión)

---

## 1. ¿Qué es este Hito?

El **Hito 1** es la primera entrega concreta del backend de Quantia. Su objetivo es dejar lista la **arquitectura base** de la API REST:

- Proyecto Spring Boot 3 compilable y ejecutable.
- Conexión a base de datos relacional (PostgreSQL en desarrollo local).
- Modelo de datos de las entidades principales del dominio.
- Endpoint de salud (`/health`) para verificar que el servicio está vivo.
- Manejo estandarizado de errores en JSON.
- Documentación automática con Swagger/OpenAPI.
- Dockerfile y docker-compose para levantar todo con un solo comando.

Este hito **no incluye aún** lógica de negocio compleja (análisis financiero, JWT, integración con ML, etc.). Es la base sobre la cual se construirán los siguientes hitos.

---

## 2. Estructura del proyecto creada

```
backend-api/
├── pom.xml                              # Configuración de Maven y dependencias
├── Dockerfile                           # Imagen Docker del backend
├── docker-compose.yml                   # Orquestación: backend + PostgreSQL
├── src/
│   └── main/
│       ├── java/com/quantia/backend/
│       │   ├── BackendApiApplication.java       # Clase principal (punto de entrada)
│       │   ├── config/
│       │   │   └── OpenApiConfig.java           # Configuración Swagger/OpenAPI
│       │   ├── controller/
│       │   │   └── HealthController.java        # Endpoint GET /api/v1/health
│       │   ├── dto/
│       │   │   ├── request/
│       │   │   │   ├── AnalisisFinancieroRequest.java
│       │   │   │   └── TransaccionEntrada.java
│       │   │   └── response/
│       │   │       ├── HealthResponse.java
│       │   │       └── ErrorResponse.java
│       │   ├── exception/
│       │   │   └── GlobalExceptionHandler.java  # Manejador global de errores
│       │   ├── model/
│       │   │   ├── Usuario.java
│       │   │   ├── Transaccion.java
│       │   │   ├── Presupuesto.java
│       │   │   ├── Deuda.java
│       │   │   └── ListaCompra.java
│       │   └── repository/
│       │       ├── UsuarioRepository.java
│       │       ├── TransaccionRepository.java
│       │       ├── PresupuestoRepository.java
│       │       ├── DeudaRepository.java
│       │       └── ListaCompraRepository.java
│       └── resources/
│           ├── application.properties         # Configuración general
│           └── application-dev.properties     # Configuración perfil dev (PostgreSQL local)
```

---

## 3. Qué hace cada archivo (explicación para persona externa)

### 3.1 Punto de entrada y configuración

| Archivo | Qué hace |
|---------|----------|
| `BackendApiApplication.java` | **Clase principal.** Anotada con `@SpringBootApplication`. Al ejecutarla, inicia todo el contexto de Spring, levanta el servidor embebido (Tomcat) en el puerto 8080 y escanea todos los componentes del paquete `com.quantia.backend`. |
| `OpenApiConfig.java` | **Configuración de Swagger/OpenAPI.** Define la documentación automática de la API. Expone la UI visual en `/swagger-ui.html` y la especificación JSON en `/v3/api-docs`. Incluye título, versión y descripción de endpoints principales. |

### 3.2 Controlador y DTOs

| Archivo | Qué hace |
|---------|----------|
| `HealthController.java` | **Controlador REST.** Define el endpoint `GET /api/v1/health`. Devuelve un JSON con estado `"UP"`, timestamp y nombre del servicio. Es el primer endpoint que consumen el frontend y otros servicios para validar conectividad. |
| `HealthResponse.java` | **DTO de respuesta del health.** Contiene tres campos: `status` (estado), `timestamp` (fecha/hora) y `service` (nombre del servicio). |
| `ErrorResponse.java` | **DTO estandarizado de errores.** Estructura JSON consistente para todos los códigos de error (400, 404, 503, etc.). Incluye timestamp, código HTTP, tipo de error, mensaje, ruta y lista opcional de detalles de campos inválidos. |
| `TransaccionEntrada.java` | **DTO de entrada de una transacción.** Recibe descripción, valor, fecha, método de pago, categoría sugerida por el usuario, moneda origen, monto origen y tasa de cambio. Incluye validaciones Jakarta (ej. valor mayor a cero, descripción no vacía). |
| `AnalisisFinancieroRequest.java` | **DTO de entrada del análisis financiero.** Agrupa el contexto del usuario (ingreso mensual, nivel de endeudamiento, frecuencia de ahorro) y el listado de transacciones. Se usará en el endpoint principal `POST /api/v1/analisis-financiero` (implementado en Hito 4). |

### 3.3 Manejo de errores

| Archivo | Qué hace |
|---------|----------|
| `GlobalExceptionHandler.java` | **Manejador global de excepciones.** Anotado con `@RestControllerAdvice`. Intercepta errores de validación de DTOs (`@Valid`) y devuelve siempre una respuesta JSON estandarizada (`ErrorResponse`). Códigos gestionados: `400 Bad Request` para datos inválidos, `500 Internal Server Error` para errores inesperados. |

### 3.4 Modelo de datos (Entidades JPA)

| Archivo | Qué hace |
|---------|----------|
| `Usuario.java` | **Entidad Usuario.** Representa a un usuario del sistema. Incluye `userId` (identificador único para aislamiento de datos), nombre, email, contraseña y fechas de auditoría. |
| `Transaccion.java` | **Entidad Transacción.** Representa un gasto o ingreso. Incluye soporte multimoneda nativo (`monedaOrigen`, `montoOrigen`, `tasaCambio`), categoría, método de pago, origen de clasificación (ML o manual) y referencia al `userId`. |
| `Presupuesto.java` | **Entidad Presupuesto.** Representa un tope mensual por categoría. Incluye monto límite, monto gastado, saldo disponible, moneda y mes (formato YYYY-MM). |
| `Deuda.java` | **Entidad Deuda.** Representa un compromiso financiero (préstamo, tarjeta, etc.). Incluye monto total, monto abonado, saldo pendiente, moneda origen y tasa de cambio. |
| `ListaCompra.java` | **Entidad Lista de Compras.** Representa una lista de supermercado. Incluye nombre, presupuesto asignado, total estimado y bandera de confirmación. |

### 3.5 Repositorios

| Archivo | Qué hace |
|---------|----------|
| `UsuarioRepository.java` | Interfaz JPA para operaciones CRUD sobre la tabla `usuarios`. |
| `TransaccionRepository.java` | Interfaz JPA para operaciones CRUD sobre la tabla `transacciones`. |
| `PresupuestoRepository.java` | Interfaz JPA para operaciones CRUD sobre la tabla `presupuestos`. |
| `DeudaRepository.java` | Interfaz JPA para operaciones CRUD sobre la tabla `deudas`. |
| `ListaCompraRepository.java` | Interfaz JPA para operaciones CRUD sobre la tabla `listas_compras`. |

Todos extienden `JpaRepository`, lo que brinda métodos como `save()`, `findById()`, `findAll()`, `delete()` sin escribir código SQL.

### 3.6 Configuración y despliegue

| Archivo | Qué hace |
|---------|----------|
| `pom.xml` | **Archivo de Maven.** Define el proyecto, versión de Java (21), dependencias (Spring Web, Spring Data JPA, PostgreSQL, Springdoc OpenAPI, Lombok, Validación) y plugins de build. |
| `application.properties` | Configuración general: nombre de app, puerto 8080, endpoints de Swagger, niveles de log. |
| `application-dev.properties` | Configuración del perfil de desarrollo: URL de PostgreSQL local, credenciales, dialecto de Hibernate, `ddl-auto=update` (crea/actualiza tablas automáticamente). |
| `Dockerfile` | Imagen Docker basada en `eclipse-temurin:21-jre-alpine`. Copia el JAR compilado y expone el puerto 8080. |
| `docker-compose.yml` | Orquestación de dos servicios: `backend-api` (construye la imagen y depende de postgres) y `postgres` (base de datos Puerto 5432). Variables de entorno para credenciales de BD. |

---

## 4. Cómo ejecutar el proyecto

### Opción A: Con Docker Compose (recomendado)

Desde la carpeta `backend-api/`:

```bash
docker compose up --build
```

Esto levanta:
- **PostgreSQL** en el puerto 5432 (base de datos `quantia`).
- **Backend API** en el puerto 8080.

Luego podés acceder a:
- API: `http://localhost:8080/api/v1/health`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

### Opción B: Con Maven local

Requisitos: Java 21 instalado y PostgreSQL corriendo en `localhost:5432`.

```bash
# 1. Compilar
mvn clean package

# 2. Ejecutar con perfil dev
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

---

## 5. Decisiones de diseño tomadas en este Hito

| Decisión | Justificación |
|----------|---------------|
| **Java 21 + Spring Boot 3.2.0** | Versiones LTS modernas, compatibles con el stack acordado en el documento colaborativo. |
| **PostgreSQL** | Base de datos relacional robusta, fácil de correr localmente con Docker y compatible con el despliegue en OCI. |
| **Lombok** | Reduce código repetitivo (getters, setters, constructores) en entidades y DTOs. |
| **Aislamiento por `userId`** | Todas las entidades transaccionales incluyen `userId` para garantizar que los datos de un usuario nunca se mezclen con los de otro (requisito desde el día 1 según el doc colaborativo). |
| **Multimoneda nativo** | Campos `monedaOrigen`, `montoOrigen`, `tasaCambio` en `Transaccion` y `Deuda` para soportar NIO ↔ USD sin conversiones manuales en el frontend. |
| **Errores estandarizados** | `@RestControllerAdvice` + `ErrorResponse` asegura que el frontend siempre reciba JSON consistente, facilitando el manejo de errores en la UI. |
| **Swagger/OpenAPI** | Documentación automática que sirve de contrato vivo para Data Science y Frontend mientras se definen los endpoints definitivos. |

---

## 6. Qué falta (próximos hitos)

Este Hito 1 sienta las bases. Los siguientes hitos (según el cronograma en `DocsPersonales/backend-todo.md`) serán:

1. **Hito 2 (Días 3–4):** Autenticación JWT + Spring Security + cuenta demo preconfigurada.
2. **Hito 3 (Día 5):** CRUDs de presupuestos, deudas y listas de compras + lógica contable de Margen Libre.
3. **Hito 4 (Días 6–7):** Integración con microservicio ML (FastAPI) mediante `RestClient` y endpoint principal `/api/v1/analisis-financiero`.
4. **Hito 5 (Día 8):** OCR de recibos y OCI Object Storage.
5. **Hito 6 (Días 9–10):** Despliegue en OCI Compute y pruebas E2E con el frontend.

---

## 7. Cómo revisar este código

Si sos integrante de otro equipo (Data Science o Frontend), podés:

1. Revisar los DTOs en `dto/request/` para ver qué campos espera el backend en los endpoints de análisis y clasificación.
2. Revisar las entidades en `model/` para entender cómo se almacenan los datos en la base de datos.
3. Acceder a `http://localhost:8080/swagger-ui.html` una vez levantado el servicio para ver la documentación interactiva de los endpoints disponibles.
4. Probar `GET /api/v1/health` para validar que el servicio responde.

---

> **Nota:** Este documento y el código correspondiente viven en la rama `feat/backend-hito1-setup`. Una vez revisado y aprobado por el equipo, se hará merge a `dev` siguiendo el flujo GitFlow definido en `CONTRIBUTING.md`.