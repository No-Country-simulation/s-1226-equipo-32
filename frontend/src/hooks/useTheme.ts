"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "quantia-theme";
const CHANGE_EVENT = "quantia-theme-change";

/** Suscripción al cambio de clase `dark` en <html> (fuente única de verdad). */
function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

/**
 * Alterna tema claro/oscuro agregando la clase `dark` al <html>.
 * Guarda únicamente la preferencia visual (NO datos de sesión ni de usuario).
 */
export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY) === "dark") {
      document.documentElement.classList.add("dark");
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.classList.toggle("dark");
    window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { isDark, toggleTheme };
}
