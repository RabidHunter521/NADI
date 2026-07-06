"use client";

import { createContext, useContext, useMemo, useState } from "react";
import {
  type IndustryKey,
  buildWhatsappLink,
  industries,
} from "@/lib/site";

type IndustryContextValue = {
  selected: IndustryKey;
  setSelected: (key: IndustryKey) => void;
  pain: string;
  whatsappHref: string;
};

const IndustryContext = createContext<IndustryContextValue | null>(null);

export function IndustryProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<IndustryKey>("general");

  const value = useMemo(() => {
    const content = industries[selected];
    return {
      selected,
      setSelected,
      pain: content.pain,
      whatsappHref: buildWhatsappLink(content.prefill),
    };
  }, [selected]);

  return (
    <IndustryContext.Provider value={value}>
      {children}
    </IndustryContext.Provider>
  );
}

export function useIndustry() {
  const ctx = useContext(IndustryContext);
  if (!ctx) {
    throw new Error("useIndustry must be used within an IndustryProvider");
  }
  return ctx;
}
