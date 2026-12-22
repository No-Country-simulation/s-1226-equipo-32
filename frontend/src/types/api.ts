/**
 * Contratos TypeScript del JSON devuelto por la API de Quantia.
 * Basados en la estructura mostrada en el diseño (design/stitch/.../resultado_json_json/code.html)
 * y en docs/arquitectura-flujo.md. Se ajustarán cuando se publique docs/openapi.yaml.
 */

export type Moneda = "NIO" | "USD";
export type Horizonte = "Diario" | "Semanal" | "Quincenal" | "Mensual";
export type PerfilFinanciero = "Saludable" | "En observación" | "En riesgo";
export type Prioridad = "Alta" | "Media" | "Baja";
export type MetodoPago = "Débito" | "Efectivo" | "Crédito" | "Transferencia";

export const CATEGORIAS = [
  "Vivienda",
  "Alimentación",
  "Transporte",
  "Servicios",
  "Salud",
  "Educación",
  "Entretenimiento",
  "Suscripciones",
  "Compras",
  "Deudas",
  "Ahorro/Inversión",
  "Otros",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export interface Diagnostico {
  puntaje_salud: number;
  perfil: PerfilFinanciero;
  probabilidad: number;
  mensaje?: string;
  resumen?: string;
}

export interface ResumenFinanciero {
  ingreso_total: number;
  gasto_total: number;
  ahorro_estimado: number;
  relacion_deuda_ingreso: number;
  proporcion_esencial: number;
}

export interface PresupuestoCategoria {
  categoria: Categoria;
  presupuestado: number;
  gastado: number;
}

export interface DistribucionCategoria {
  categoria: string;
  porcentaje: number;
  color: string;
}

export interface Patron {
  tipo: string;
  etiqueta: string;
  detalle: string;
}

export interface Habito {
  tipo: "positivo" | "riesgo";
  texto: string;
}

export interface Recomendacion {
  prioridad: Prioridad;
  texto: string;
  ahorro_estimado?: string;
  etiqueta?: string;
}

export interface CapsulaEducativa {
  titulo: string;
  contenido: string;
  prioridad?: Prioridad;
  cta?: string;
}

export interface AnalisisFinanciero {
  usuario_id: string;
  moneda_base: Moneda;
  tasa_cambio_usd: number;
  horizonte: string;
  diagnostico: Diagnostico;
  resumen_financiero: ResumenFinanciero;
  presupuesto_por_categoria: PresupuestoCategoria[];
  distribucion_gastos: DistribucionCategoria[];
  patrones_detectados: Patron[];
  habitos: Habito[];
  recomendaciones: Recomendacion[];
  capsula_educativa: CapsulaEducativa;
}

export interface Movimiento {
  id: string;
  fecha: string;
  descripcion: string;
  monto: number;
  moneda: Moneda;
  categoria: Categoria;
  categoria_sugerida?: boolean;
  metodo_pago: MetodoPago;
}

export interface EvolucionMes {
  mes: string;
  ingresos: number;
  gastos: number;
  puntaje: number;
  ahorro_acumulado: number;
}

export interface EvolucionResponse {
  variacion_ahorro: string;
  ahorro_acumulado: number;
  puntaje_actual: number;
  variacion_puntaje: string;
  tendencia_puntaje: string;
  control_hormiga: string;
  ahorro_recuperado: number;
  meses: EvolucionMes[];
}

export interface PresupuestoCategoriaDetalle {
  categoria: string;
  icono: "restaurant" | "home" | "subscriptions";
  gastado: number;
  presupuestado: number;
  porcentaje: number;
  estado: "Dentro del límite" | "Cerca (88%)" | "Excedido (+16%)";
  tono: "brand" | "warning" | "danger";
}

export interface Deuda {
  id: string;
  nombre: string;
  proximo_pago: string;
  saldo: number;
  moneda: Moneda;
}

export interface ItemLista {
  id: string;
  nombre: string;
  categoria: string;
  estimado: number;
  marcado: boolean;
}

export interface ConciliacionOcr {
  recibo: string;
  items_detectados: number;
  total_planificado: number;
  total_real: number;
  variacion: string;
}

export interface PresupuestoResponse {
  categorias: PresupuestoCategoriaDetalle[];
  deudas: Deuda[];
  lista_supermercado: ItemLista[];
  ocr: ConciliacionOcr;
}
