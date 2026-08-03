import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Photo } from "../data/photos";

export type Tab = "gallery" | "lab" | "profile";

type AppContextValue = {
  tab: Tab;
  setTab: (t: Tab) => void;
  selectedPhoto: Photo | null;
  setSelectedPhoto: (p: Photo | null) => void;
  pendingToolId: string | null;
  setPendingToolId: (id: string | null) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<Tab>("gallery");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [pendingToolId, setPendingToolId] = useState<string | null>(null);

  return (
    <AppContext.Provider
      value={{
        tab,
        setTab,
        selectedPhoto,
        setSelectedPhoto,
        pendingToolId,
        setPendingToolId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
