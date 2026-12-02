import { createContext, useContext, type ReactNode } from "react";
import { useProjectTranslations } from "../hooks/useProjectTranslations.ts";

type ProjectLocaleContextValue = ReturnType<typeof useProjectTranslations>;

const ProjectLocaleContext = createContext<ProjectLocaleContextValue | null>(null);

export function ProjectLocaleProvider({ children }: { children: ReactNode }) {
  const value = useProjectTranslations();
  return (
    <ProjectLocaleContext.Provider value={value}>{children}</ProjectLocaleContext.Provider>
  );
}

export function useProjectLocale() {
  const ctx = useContext(ProjectLocaleContext);
  if (!ctx) {
    throw new Error("useProjectLocale debe usarse dentro de ProjectLocaleProvider");
  }
  return ctx;
}
