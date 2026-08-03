import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CreditsContextValue = {
  credits: number;
  addCredits: (amount: number) => void;
  spendCredits: (amount: number) => boolean;
  hasEnough: (amount: number) => boolean;
};

const CreditsContext = createContext<CreditsContextValue | null>(null);

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [credits, setCredits] = useState(25);

  const value = useMemo<CreditsContextValue>(
    () => ({
      credits,
      addCredits: (amount) => setCredits((c) => c + amount),
      hasEnough: (amount) => credits >= amount,
      spendCredits: (amount) => {
        if (credits < amount) return false;
        setCredits((c) => c - amount);
        return true;
      },
    }),
    [credits],
  );

  return (
    <CreditsContext.Provider value={value}>{children}</CreditsContext.Provider>
  );
}

export function useCredits(): CreditsContextValue {
  const ctx = useContext(CreditsContext);
  if (!ctx) throw new Error("useCredits must be used within CreditsProvider");
  return ctx;
}
