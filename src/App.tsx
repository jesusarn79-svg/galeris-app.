import { useState } from "react";
import { AppProvider, useApp } from "./state/app";
import { CreditsProvider } from "./state/credits";
import { ThemeProvider } from "./state/theme";
import { BottomNav } from "./components/BottomNav";
import { TopBar } from "./components/TopBar";
import { GalleryScreen } from "./screens/GalleryScreen";
import { LabScreen } from "./screens/LabScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { InsufficientCreditsModal } from "./components/InsufficientCreditsModal";

const titles: Record<string, string> = {
  gallery: "GalerIA",
  lab: "Laboratorio IA",
  profile: "Perfil · Créditos",
};

function Shell() {
  const { tab, setTab } = useApp();
  const [showInsufficient, setShowInsufficient] = useState(false);

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-slate-100 dark:bg-slate-950">
      <TopBar title={titles[tab]} />
      <main className="flex-1">
        {tab === "gallery" && <GalleryScreen />}
        {tab === "lab" && <LabScreen />}
        {tab === "profile" && <ProfileScreen />}
      </main>
      <BottomNav active={tab} onChange={setTab} />

      <InsufficientCreditsModal
        open={showInsufficient}
        onClose={() => setShowInsufficient(false)}
        onWatchAd={() => {
          setShowInsufficient(false);
          setTab("profile");
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CreditsProvider>
        <AppProvider>
          <Shell />
        </AppProvider>
      </CreditsProvider>
    </ThemeProvider>
  );
}
