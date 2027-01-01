import { useEffect, useMemo, useState } from "react";
import { AppProvider, useApp } from "@/store/app-store";
import { BottomNav } from "@/components/BottomNav";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { ClosetScreen } from "@/components/screens/ClosetScreen";
import { OutfitScreen } from "@/components/screens/OutfitScreen";
import { PlannerScreen } from "@/components/screens/PlannerScreen";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { AssistantScreen } from "@/components/screens/AssistantScreen";
import { InspirationScreen } from "@/components/screens/InspirationScreen";
import { WishlistScreen } from "@/components/screens/WishlistScreen";
import { PremiumScreen } from "@/components/screens/PremiumScreen";
import { AuthScreen } from "@/components/screens/AuthScreen";
import { Toaster } from "@/components/ui/sonner";

export type TabKey =
  | "home"
  | "closet"
  | "outfits"
  | "planner"
  | "profile"
  | "assistant"
  | "inspiration"
  | "wishlist"
  | "premium";

function Shell() {
  const { user, loading } = useApp();
  const [tab, setTab] = useState<TabKey>("home");
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 650);
    return () => clearTimeout(t);
  }, []);

  const screen = useMemo(() => {
    switch (tab) {
      case "home":
        return <HomeScreen onNavigate={setTab} />;
      case "closet":
        return <ClosetScreen />;
      case "outfits":
        return <OutfitScreen />;
      case "planner":
        return <PlannerScreen />;
      case "profile":
        return <ProfileScreen onNavigate={setTab} />;
      case "assistant":
        return <AssistantScreen />;
      case "inspiration":
        return <InspirationScreen />;
      case "wishlist":
        return <WishlistScreen />;
      case "premium":
        return <PremiumScreen onNavigate={setTab} />;
      default:
        return <HomeScreen onNavigate={setTab} />;
    }
  }, [tab]);

  if (loading || !booted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#FFFCF8]">
        <div className="h-20 w-20 rounded-3xl sm-gradient-primary sm-shadow flex items-center justify-center text-3xl text-white">
          ✨
        </div>
        <p className="font-serif text-2xl font-bold text-[#241638]">StyleMate</p>
        <p className="text-xs text-[#7041C8] tracking-[0.2em] uppercase">
          Organise. Plan. Look Amazing!
        </p>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen bg-[#FFFCF8]">
      <div className="mx-auto max-w-md md:max-w-2xl min-h-screen bg-[#FFFCF8] relative pb-28">
        <div key={tab} className="sm-fade-up">
          {screen}
        </div>
        <BottomNav tab={tab} onChange={setTab} />
      </div>
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}