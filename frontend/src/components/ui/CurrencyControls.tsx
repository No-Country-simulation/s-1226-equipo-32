"use client";

import { setHorizonte, setMoneda } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { HORIZONTES, MONEDAS } from "@/lib/constants";
import { SegmentedControl } from "./SegmentedControl";

/**
 * Conmutador global de moneda (NIO C$ / USD $).
 * Escribe en `ui.moneda` del store: todas las páginas leen el mismo valor,
 * sin duplicar estado ni persistir datos en localStorage.
 */
export function CurrencyToggle({ label = "Moneda global" }: { label?: string }) {
  const moneda = useAppSelector((state) => state.ui.moneda);
  const dispatch = useAppDispatch();

  return (
    <SegmentedControl
      label={label}
      options={MONEDAS}
      value={moneda}
      onChange={(value) => dispatch(setMoneda(value))}
    />
  );
}

/** Selector de horizonte temporal del diagnóstico (Diario → Mensual). */
export function HorizonToggle() {
  const horizonte = useAppSelector((state) => state.ui.horizonte);
  const dispatch = useAppDispatch();

  return (
    <SegmentedControl
      label="Horizonte temporal"
      options={HORIZONTES.map((value) => ({ value, label: value }))}
      value={horizonte}
      onChange={(value) => dispatch(setHorizonte(value))}
    />
  );
}
