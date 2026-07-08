"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { SiteSurveyModal } from "@/components/layout/site-survey-modal";

interface SiteSurveyContextValue {
  open: () => void;
}

const SiteSurveyContext = createContext<SiteSurveyContextValue | undefined>(undefined);

export function SiteSurveyProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <SiteSurveyContext.Provider value={{ open }}>
      {children}
      <SiteSurveyModal isOpen={isOpen} onClose={close} />
    </SiteSurveyContext.Provider>
  );
}

export function useSiteSurvey() {
  const ctx = useContext(SiteSurveyContext);
  if (!ctx) throw new Error("useSiteSurvey must be used within SiteSurveyProvider");
  return ctx;
}
