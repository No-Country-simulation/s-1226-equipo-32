"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { ToastProvider } from "@/components/ui/Toast";
import { makeStore, type AppStore } from "@/store";

/** Envuelve la app con el store de Redux y el sistema de notificaciones. */
export function Providers({ children }: { children: React.ReactNode }) {
  // useState con inicializador lazy: una instancia del store por montaje y por petición SSR,
  // sin compartir el JWT entre usuarios ni acceder a refs durante el render.
  const [store] = useState<AppStore>(() => makeStore());

  return (
    <Provider store={store}>
      <ToastProvider>{children}</ToastProvider>
    </Provider>
  );
}
