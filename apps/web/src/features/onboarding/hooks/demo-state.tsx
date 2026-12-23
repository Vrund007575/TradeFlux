"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { OrganizationRequest } from "@/features/auth/types/service";
import { useTheme } from "next-themes";
import { Toaster } from "sonner";

type Draft = Partial<OrganizationRequest> & {
  completed?: boolean;
  editing?: boolean;
};
function useDemoState() {
  const [draft, setDraft] = useState<Draft>({});
  function update(changes: Draft) {
    setDraft((previous) => ({ ...previous, completed: false, ...changes }));
  }
  function restart() {
    setDraft({});
  }
  return { draft, update, restart };
}
const Context = createContext<ReturnType<typeof useDemoState> | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const state = useDemoState();
  const { resolvedTheme } = useTheme();
  return (
    <Context.Provider value={state}>
      {children}
      <Toaster
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        position="bottom-center"
      />
    </Context.Provider>
  );
}
export function useDemo() {
  const value = useContext(Context);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}
