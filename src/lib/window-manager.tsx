"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface WindowManagerContextValue {
  activeWindowId: string | null;
  focusWindow: (id: string) => void;
  getZIndex: (id: string) => number;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(
  null
);

const BASE_Z_INDEX = 10;

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [activeWindowId, setActiveWindowId] = useState<string | null>("about");
  const [windowOrder, setWindowOrder] = useState<string[]>([]);

  const focusWindow = useCallback((id: string) => {
    setActiveWindowId(id);
    setWindowOrder((prev) => {
      const next = prev.filter((wId) => wId !== id);
      next.push(id);
      return next;
    });
  }, []);

  const getZIndex = useCallback(
    (id: string) => {
      const index = windowOrder.indexOf(id);
      if (index === -1) return BASE_Z_INDEX;
      return BASE_Z_INDEX + index + 1;
    },
    [windowOrder]
  );

  const value = useMemo(
    () => ({ activeWindowId, focusWindow, getZIndex }),
    [activeWindowId, focusWindow, getZIndex]
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager(): WindowManagerContextValue {
  const context = useContext(WindowManagerContext);
  if (!context) {
    throw new Error(
      "useWindowManager must be used within a WindowManagerProvider"
    );
  }
  return context;
}
