"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ProjectBriefModal } from "./ProjectBriefModal";

type BriefContextValue = { openBrief: () => void };

const BriefContext = createContext<BriefContextValue>({ openBrief: () => {} });

/** Lets any button on the site open the free-estimate form without leaving the page. */
export function useBrief() {
  return useContext(BriefContext);
}

export function BriefModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openBrief = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openBrief }), [openBrief]);

  return (
    <BriefContext.Provider value={value}>
      {children}
      <ProjectBriefModal open={open} onClose={() => setOpen(false)} />
    </BriefContext.Provider>
  );
}
