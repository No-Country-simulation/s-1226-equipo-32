"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/store";

export function Providers({ children }: { children: React.ReactNode }) {
  // useState con inicializador lazy: una instancia del store por montaje y por petición SSR,
  // sin compartir el JWT entre usuarios ni acceder a refs durante el render.
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
