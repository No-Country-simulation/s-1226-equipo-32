---
name: "Quantia — Sistema de Diseño"
description: "Sistema de diseño claro, confiable y educativo para Quantia, asistente inteligente de salud y educación financiera para Latinoamérica."
---

## Overview

Quantia es un asistente inteligente de salud y educación financiera para usuarios de Latinoamérica (no un banco tradicional). La interfaz debe sentirse **confiable, didáctica, optimista, profesional pero humana**, evitando la frialdad del look bancario corporativo.

El estilo visual combina un **minimalismo cálido y aireado** con tarjetas suaves de bordes redondeados (`16px`), abundante espacio en blanco, jerarquía tipográfica nítida en **Plus Jakarta Sans** y una paleta fresca en tonos teal/verde (salud y crecimiento) acentuada con ámbar cálido (educación y acción). La aplicación es desktop-first (sidebar fija de `240px`, contenido máximo `1280px`) y completamente responsive en móvil.

## Colors

La paleta parte del teal profundo `#0F766E` como color primario de confianza y crecimiento, acompañado por fondos muy claros `#F7FAFA` y tarjetas blancas `#FFFFFF` con bordes sutiles `#E6EFEF`. El ámbar `#F59E0B` funciona como acento educativo exclusivo para cápsulas de aprendizaje, badges de consejo y highlights. Los estados semánticos comunican el diagnóstico financiero (Saludable, En observación, En riesgo) siempre acompañados de texto o ícono para no depender solo del color.

```yaml
colors:
  primary: "#0F766E"
  on-primary: "#FFFFFF"
  primary-hover: "#0D9488"
  primary-container: "#CCFBF1"
  on-primary-container: "#0F766E"
  primary-subtle: "#F0FDFA"
  accent: "#F59E0B"
  on-accent: "#0F172A"
  accent-container: "#FEF3C7"
  on-accent-container: "#78350F"
  surface: "#F7FAFA"
  on-surface: "#0F172A"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F0FDFA"
  surface-container: "#E6EFEF"
  on-surface-variant: "#475569"
  muted: "#64748B"
  outline: "#D7E5E3"
  outline-variant: "#E6EFEF"
  success: "#16A34A"
  on-success: "#052E16"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#F59E0B"
  on-warning: "#0F172A"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#EF4444"
  on-error: "#3C0909"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
  chart-teal: "#0F766E"
  chart-mint: "#14B8A6"
  chart-amber: "#F59E0B"
  chart-indigo: "#6366F1"
  chart-orange: "#F97316"
  chart-slate: "#64748B"
  dark:
    surface: "#0B1211"
    on-surface: "#F1F5F9"
    surface-container-lowest: "#111B1A"
    surface-container-low: "#162422"
    surface-container: "#1E2F2D"
    on-surface-variant: "#CBD5E1"
    muted: "#94A3B8"
    outline: "#2C423F"
    outline-variant: "#1E302E"
    primary-subtle: "#123430"
    on-primary-subtle: "#CCFBF1"
```

## Typography

Se utiliza **Plus Jakarta Sans** en toda la interfaz por su excelente legibilidad numérica y calidez moderna, y **IBM Plex Mono** exclusivamente para el inspector de respuestas JSON de la API. Todos los montos, porcentajes, puntajes y columnas numéricas usan `tabular-nums` para alineación vertical precisa.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

El sistema se basa en una cuadrícula estricta de **8px** (con paso medio de `4px`). En escritorio, la aplicación usa una barra lateral izquierda fija de `240px` y un área principal fluida centrada con ancho máximo de `1280px` y padding de `32px`. En móvil (`< 768px`), la barra lateral se reemplaza por un topbar compacto y navegación inferior fija, con padding de `16px`.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  4xl: 48px
  5xl: 64px
```

## Elevation & Depth

Las tarjetas usan elevación mínima mediante superficie blanca (`#FFFFFF`) sobre el fondo `#F7FAFA`, borde sutil de `1px` en `#E6EFEF` y sombra difusa muy suave (`0 1px 2px rgba(15,23,42,0.06), 0 4px 12px rgba(15,23,42,0.04)`). Al hacer hover en tarjetas interactivas se elevan ligeramente (`-2px` en Y). No se usan sombras pesadas ni efectos glassmorphism.

## Shapes

Bordes amables y consistentes: `16px` (`lg`) para tarjetas y contenedores principales, `10px` (`DEFAULT`) para botones e inputs de altura `44px`, `12px` (`md`) para paneles internos, y `9999px` (`full`) para pills, badges de estado, chips de categoría y conmutadores segmentados.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transiciones rápidas y naturales (`150ms–220ms ease-out`) para hover y foco; `250ms–300ms` para apertura de modales, steppers y paneles. Los medidores semicirculares y barras de progreso animan su llenado al cargar. Se respeta estrictamente `prefers-reduced-motion` desactivando animaciones decorativas.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Cercano, claro, optimista y educativo en español latinoamericano (`es-LA`). Evitar jerga bancaria técnica sin explicación; cuando aparezca un término financiero (como "relación deuda/ingreso" o "fondo de emergencia"), incluir un tooltip educativo `?`.
- **Botones y acciones:** Verbos orientados a la acción del usuario (`Analizar mis finanzas`, `Registrar abono`, `Subir foto de recibo`, `Copiar JSON`).
- **Formatos numéricos:** Moneda visible con símbolo y separador de miles: `C$ 12,450.00` para córdobas nicaragüenses (NIO) y `$ 350.00` para dólares (USD), siempre con `tabular-nums`.
- **Estados:** Carga con skeletons shimmer; vacíos con ilustración amigable y CTA directo; errores de API en lenguaje humano con botón `Reintentar` sin exponer trazas técnicas.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
