"use client";

import { CheckCircle2, X } from "lucide-react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface ToastItem {
  id: number;
  message: string;
}

const ToastContext = createContext<(message: string) => void>(() => {});

/** Hook para mostrar confirmaciones breves desde cualquier componente cliente. */
export function useToast() {
  return useContext(ToastContext);
}

/** Proveedor de toasts en esquina superior derecha (auto-cierre a los 2.8s). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-lg right-lg z-50 flex flex-col gap-sm max-w-sm"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="flex items-center gap-md rounded-control border border-line bg-card px-lg py-md shadow-card text-body-md text-ink"
          >
            <CheckCircle2 className="size-5 text-success shrink-0" aria-hidden="true" />
            <span>{toast.message}</span>
            <button
              type="button"
              aria-label="Cerrar notificación"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="text-ink-subtle hover:text-ink cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
