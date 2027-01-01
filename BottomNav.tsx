import { Home, Shirt, Sparkles, CalendarDays, User } from "lucide-react";
import type { TabKey } from "@/App";
import { cn } from "@/lib/utils";

const TABS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: "home", label: "Home", icon: Home },
  { key: "closet", label: "Closet", icon: Shirt },
  { key: "outfits", label: "Outfits", icon: Sparkles },
  { key: "planner", label: "Planner", icon: CalendarDays },
  { key: "profile", label: "Profile", icon: User },
];

export function BottomNav({
  tab,
  onChange,
}: {
  tab: TabKey;
  onChange: (t: TabKey) => void;
}) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:max-w-2xl px-4 pb-4 pt-3 bg-gradient-to-t from-[#FFFCF8] via-[#FFFCF8]/95 to-transparent z-40">
      <div className="flex items-center justify-between rounded-3xl bg-white border border-[#E9DCFB] sm-shadow px-2 py-2">
        {TABS.map(({ key, label, icon: Icon }) => {
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 transition-all duration-200",
                active
                  ? "bg-[#7041C8] text-white sm-shadow-soft"
                  : "bg-transparent text-[#8B7AA3] hover:text-[#7041C8] hover:bg-[#F5DCEB]"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  active ? "text-white" : "text-[#8B7AA3]"
                )}
                strokeWidth={active ? 2.4 : 2}
              />
              <span
                className={cn(
                  "text-[10px] font-semibold tracking-wide",
                  active ? "text-white" : "text-[#8B7AA3]"
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}