"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface RouteLoadingContextValue {
  isRouteLoading: boolean;
  setIsRouteLoading: (loading: boolean) => void;
}

const RouteLoadingContext = createContext<RouteLoadingContextValue | null>(null);

export function RouteLoadingProvider({ children }: { children: ReactNode }) {
  const [isRouteLoading, setIsRouteLoading] = useState(false);

  return (
    <RouteLoadingContext.Provider value={{ isRouteLoading, setIsRouteLoading }}>
      {children}
    </RouteLoadingContext.Provider>
  );
}

export function useRouteLoading(): RouteLoadingContextValue {
  const context = useContext(RouteLoadingContext);
  if (!context) {
    throw new Error("useRouteLoading must be used within RouteLoadingProvider");
  }
  return context;
}

// Menahan render footer saat animasi loading pindah halaman sedang berlangsung
export function DeferredFooter({ children }: { children: ReactNode }) {
  const { isRouteLoading } = useRouteLoading();

  if (isRouteLoading) {
    return null;
  }

  return <>{children}</>;
}
