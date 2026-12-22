import type {
  AnalisisFinanciero,
  EvolucionResponse,
  Movimiento,
  PresupuestoResponse,
} from "@/types/api";
import { CHART_COLORS, TASA_CAMBIO_DEMO, USUARIO_DEMO } from "./constants";

/**
 * DATOS DE DEMOSTRACIÓN PARA VISUALIZAR EL DISEÑO.
 * Solo se usan mientras el backend publica docs/openapi.yaml. NO contienen
 * lógica financiera: el frontend sigue siendo una capa de presentación pura.
 * Se reemplazan 1 a 1 por los hooks de RTK Query cuando la API esté disponible.
 */

export const DEMO_ANALISIS: AnalisisFinanciero = {
  usuario_id: USUARIO_DEMO.userId,
  moneda_base: "NIO",
  tasa_cambio_usd: TASA_CAMBIO_DEMO,
  horizonte: "Mensual",
  diagnostico: {
    puntaje_salud: 72,
    perfil: "En observación",
    probabilidad: 0.78,
    mensaje: "Tu salud financiera es estable, con margen de mejora",
    resumen:
      "Tus ingresos cubren tus gastos esenciales y mantienes un ahorro positivo del 18.5%, pero tus suscripciones y gastos hormiga están frenando tu fondo de emergencia.",
  },
  resumen_financiero: {
    ingreso_total: 32500,
    gasto_total: 26480,
    ahorro_estimado: 6020,
    relacion_deuda_ingreso: 0.246,
    proporcion_esencial: 0.68,
  },
  presupuesto_por_categoria: [
    { categoria: "Vivienda", presupuestado: 11910, gastado: 10250 },
    { categoria: "Alimentación", presupuestado: 8000, gastado: 7040 },
    { categoria: "Transporte", presupuestado: 4500, gastado: 3200 },
    { categoria: "Suscripciones", presupuestado: 1500, gastado: 1740 },
  ],
  distribucion_gastos: [
    { categoria: "Vivienda", porcentaje: 39, color: CHART_COLORS[0] },
    { categoria: "Alimentación", porcentaje: 27, color: CHART_COLORS[1] },
    { categoria: "Transporte", porcentaje: 16, color: CHART_COLORS[2] },
    { categoria: "Otros / Ocio", porcentaje: 18, color: CHART_COLORS[3] },
  ],
  patrones_detectados: [
    {
      tipo: "gastos_hormiga",
      etiqueta: "Gastos hormiga",
      detalle: "C$ 1,850.00 en 14 compras pequeñas",
    },
    {
      tipo: "dias_pico",
      etiqueta: "Días pico",
      detalle: "Viernes y sábados (+42% gasto)",
    },
    {
      tipo: "gastos_recurrentes",
      etiqueta: "Gastos recurrentes",
      detalle: "5 pagos fijos mensuales",
    },
    {
      tipo: "suscripciones",
      etiqueta: "Suscripciones",
      detalle: "3 activas (C$ 1,740.00 / mes)",
    },
  ],
  habitos: [
    { tipo: "positivo", texto: "Pagas tu vivienda dentro de los primeros 5 días del mes." },
    { tipo: "positivo", texto: "Mantienes un ahorro constante cada quincena." },
    {
      tipo: "riesgo",
      texto: "Compras impulsivas de fin de semana sin presupuesto asignado.",
    },
    {
      tipo: "riesgo",
      texto: "Uso frecuente de tarjeta de crédito en suscripciones en USD.",
    },
  ],
  recomendaciones: [
    {
      prioridad: "Alta",
      texto: "Cancela o pausa 1 suscripción de streaming duplicada y define un tope semanal de cafés.",
      ahorro_estimado: "Ahorro: C$ 960/mes",
    },
    {
      prioridad: "Media",
      texto: "Automatiza el traslado de C$ 3,000 por quincena a tu fondo de emergencia.",
      etiqueta: "+12% meta",
    },
    {
      prioridad: "Baja",
      texto: "Usa la lista de supermercado inteligente antes de ir de compras para evitar compras duplicadas.",
      etiqueta: "Educación",
    },
  ],
  capsula_educativa: {
    titulo: "La regla del 50/30/20 aplicada a tus quincenas",
    contenido:
      "Actualmente destinas 32% a gastos no esenciales. Si reduces tus cafés y entregas a domicilio en C$ 1,200 al mes, alcanzarás tu meta de emergencia 4 meses antes.",
    prioridad: "Alta",
    cta: "Ajustar mi presupuesto",
  },
};

export const DEMO_EVOLUCION: EvolucionResponse = {
  variacion_ahorro: "+8% vs. mes anterior",
  ahorro_acumulado: 31450,
  puntaje_actual: 72,
  variacion_puntaje: "+6 pts en 3 meses",
  tendencia_puntaje: "Tendencia positiva constante",
  control_hormiga: "-14% desde septiembre",
  ahorro_recuperado: 1120,
  meses: [
    { mes: "Jul", ingresos: 29500, gastos: 25100, puntaje: 64, ahorro_acumulado: 18000 },
    { mes: "Ago", ingresos: 30200, gastos: 24800, puntaje: 66, ahorro_acumulado: 21300 },
    { mes: "Sep", ingresos: 30500, gastos: 25700, puntaje: 65, ahorro_acumulado: 24000 },
    { mes: "Oct", ingresos: 31500, gastos: 24800, puntaje: 69, ahorro_acumulado: 26500 },
    { mes: "Nov", ingresos: 32000, gastos: 25100, puntaje: 70, ahorro_acumulado: 29000 },
    { mes: "Dic", ingresos: 32500, gastos: 26480, puntaje: 72, ahorro_acumulado: 31450 },
  ],
};

export const DEMO_MOVIMIENTOS: Movimiento[] = [
  {
    id: "mov-1",
    fecha: "14 dic 2026",
    descripcion: "Supermercado La Colonia",
    monto: 1840,
    moneda: "NIO",
    categoria: "Alimentación",
    metodo_pago: "Débito",
  },
  {
    id: "mov-2",
    fecha: "12 dic 2026",
    descripcion: "Plan Streaming Familiar",
    monto: 548.38,
    moneda: "USD",
    categoria: "Suscripciones",
    metodo_pago: "Crédito",
  },
  {
    id: "mov-3",
    fecha: "10 dic 2026",
    descripcion: "Combustible Estación Puma",
    monto: 1250,
    moneda: "NIO",
    categoria: "Transporte",
    metodo_pago: "Efectivo",
  },
  {
    id: "mov-4",
    fecha: "08 dic 2026",
    descripcion: "Farmacia Kielsa",
    monto: 680,
    moneda: "NIO",
    categoria: "Salud",
    metodo_pago: "Débito",
  },
  {
    id: "mov-5",
    fecha: "05 dic 2026",
    descripcion: "Alquiler Apartamento",
    monto: 10253.6,
    moneda: "USD",
    categoria: "Vivienda",
    metodo_pago: "Transferencia",
  },
];

export const DEMO_PRESUPUESTO: PresupuestoResponse = {
  categorias: [
    {
      categoria: "Alimentación",
      icono: "restaurant",
      gastado: 7040,
      presupuestado: 8000,
      porcentaje: 88,
      estado: "Cerca (88%)",
      tono: "warning",
    },
    {
      categoria: "Vivienda",
      icono: "home",
      gastado: 10250,
      presupuestado: 11000,
      porcentaje: 93,
      estado: "Dentro del límite",
      tono: "brand",
    },
    {
      categoria: "Suscripciones",
      icono: "subscriptions",
      gastado: 1740,
      presupuestado: 1500,
      porcentaje: 100,
      estado: "Excedido (+16%)",
      tono: "danger",
    },
  ],
  deudas: [
    {
      id: "deuda-1",
      nombre: "Préstamo personal",
      proximo_pago: "Próximo pago: 20 dic 2026",
      saldo: 18400,
      moneda: "NIO",
    },
    {
      id: "deuda-2",
      nombre: "Tarjeta Multimoneda",
      proximo_pago: "Próximo pago: 28 dic 2026",
      saldo: 215,
      moneda: "USD",
    },
  ],
  lista_supermercado: [
    {
      id: "item-1",
      nombre: "Frutas, verduras y granos básicos",
      categoria: "Alimentación",
      estimado: 950,
      marcado: true,
    },
    {
      id: "item-2",
      nombre: "Detergente y artículos de higiene",
      categoria: "Hogar / Servicios",
      estimado: 520,
      marcado: true,
    },
  ],
  ocr: {
    recibo: "#4821",
    items_detectados: 3,
    total_planificado: 1470,
    total_real: 1610,
    variacion: "+9.5%",
  },
};

/** Respuesta cruda que se muestra en /json (idéntica a la del diseño). */
export const DEMO_JSON_RESPONSE = {
  usuario_id: "usr_valeria_mendoza",
  moneda_base: "NIO",
  tasa_cambio_usd: TASA_CAMBIO_DEMO,
  horizonte: "mensual",
  diagnostico: {
    puntaje_salud: 72,
    perfil: "En observación",
    probabilidad: 0.78,
  },
  resumen_financiero: {
    ingreso_total: 32500.0,
    gasto_total: 26480.0,
    ahorro_estimado: 6020.0,
    relacion_deuda_ingreso: 0.246,
    proporcion_esencial: 0.68,
  },
  patrones_detectados: [
    { tipo: "gastos_hormiga", monto: 1850.0, frecuencia: 14 },
    { tipo: "dias_pico", dias: ["viernes", "sabado"] },
  ],
  capsula_educativa: {
    titulo: "La regla del 50/30/20 aplicada a tus quincenas",
    prioridad: "Alta",
  },
};
