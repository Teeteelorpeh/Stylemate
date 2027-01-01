import { useMemo } from "react";
import {
  Sparkles,
  Shirt,
  Heart,
  CalendarDays,
  MessageCircle,
  Lightbulb,
  ShoppingBag,
  Crown,
  Plus,
  ArrowRight,
} from "lucide-react";
import { useApp, CATEGORIES } from "@/store/app-store";
import type { TabKey } from "@/App";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const HERO_IMG =
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80";

const QUICK_IMAGES: Record<string, string> = {
  outfits:
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80",
  planner:
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80",
  assistant:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
  inspiration:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80",
  wishlist:
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80",
  premium:
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&q=80",
};

export function HomeScreen({ onNavigate }: { onNavigate: (t: TabKey) => void }) {
  const { user, items, outfits, plans } = useApp();

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const recent = items.slice(0, 6);
  const favorites = outfits.filter((o) => o.favorite).slice(0, 2);
  const upcoming = [...plans]
    .filter((p) => new Date(p.date) >= new Date(new Date().toDateString()))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 2);

  const quickLinks: {
    key: TabKey;
    label: string;
    icon: typeof Sparkles;
  }[] = [
    { key: "outfits", label: "AI Outfits", icon: Sparkles },
    { key: "planner", label: "Planner", icon: CalendarDays },
    { key: "assistant", label: "Assistant", icon: MessageCircle },
    { key: "inspiration", label: "Inspiration", icon: Lightbulb },
    { key: "wishlist", label: "Wishlist", icon: ShoppingBag },
    { key: "premium", label: "Premium", icon: Crown },
  ];

  return (
    <div className="px-5 pt-8 pb-6 space-y-7">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7041C8] font-semibold">
            {greeting}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#241638] leading-tight mt-1">
            {user?.name?.split(" ")[0] || "Style Lover"}
          </h1>
          <p className="text-sm text-[#7A6890] mt-1">
            Organise. Plan. Look Amazing!
          </p>
        </div>
        <button
          onClick={() => onNavigate("profile")}
          className="h-14 w-14 rounded-2xl bg-[#7041C8] flex items-center justify-center text-white text-xl font-semibold sm-shadow hover:scale-105 transition-transform overflow-hidden shrink-0"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="avatar"
              className="h-full w-full object-cover"
            />
          ) : (
            (user?.name?.[0] || "S").toUpperCase()
          )}
        </button>
      </header>

      <Card className="border-0 rounded-3xl sm-shadow overflow-hidden relative">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Wardrobe"
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#7041C8]/95 via-[#7041C8]/85 to-[#B58AF0]/80" />
        </div>
        <CardContent className="relative p-6 space-y-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/80 font-semibold">
                Wardrobe Overview
              </p>
              <p className="font-serif text-5xl font-bold mt-1 leading-none">
                {items.length}
              </p>
              <p className="text-sm text-white/90 mt-1">
                items in your closet
              </p>
            </div>
            <div className="h-16 w-16 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center">
              <Shirt className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Outfits" value={outfits.length} />
            <Stat
              label="Favourites"
              value={outfits.filter((o) => o.favorite).length}
            />
            <Stat label="Planned" value={plans.length} />
          </div>
          <Button
            onClick={() => onNavigate("closet")}
            className="w-full bg-white text-[#7041C8] hover:bg-[#F5DCEB] rounded-2xl font-semibold h-11"
          >
            <Plus className="h-4 w-4 mr-2" /> Add New Item
          </Button>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-[#241638]">
          Quick Access
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {quickLinks.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-white border border-[#E9DCFB] p-2 sm-shadow-soft hover:border-[#B58AF0] hover:-translate-y-0.5 transition-all overflow-hidden"
            >
              <span className="relative h-16 w-full rounded-xl overflow-hidden bg-[#F5DCEB]">
                <img
                  src={QUICK_IMAGES[key]}
                  alt={label}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#7041C8]/70 to-transparent flex items-end justify-center pb-1">
                  <Icon className="h-4 w-4 text-white" />
                </span>
              </span>
              <span className="text-[11px] font-semibold text-[#241638] text-center leading-tight pb-1">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Recently Added
          </h2>
          <button
            onClick={() => onNavigate("closet")}
            className="text-xs font-semibold text-[#7041C8] flex items-center gap-1 hover:text-[#5A2FA8]"
          >
            View all <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        {recent.length === 0 ? (
          <EmptyCard
            title="Your closet is empty"
            body="Add your first clothing item to unlock outfit suggestions."
            action="Add item"
            onAction={() => onNavigate("closet")}
          />
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
            {recent.map((item) => (
              <div
                key={item.id}
                className="min-w-32 w-32 rounded-2xl bg-white border border-[#E9DCFB] sm-shadow-soft overflow-hidden"
              >
                <div className="h-28 bg-[#F5DCEB] flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl">
                      {CATEGORIES.find((c) => c.key === item.category)?.emoji}
                    </span>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-xs font-semibold text-[#241638] truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-[#7A6890] capitalize">
                    {item.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-[#241638]">
          Outfit Suggestions
        </h2>
        {favorites.length === 0 ? (
          <EmptyCard
            title="No saved looks yet"
            body="Generate AI outfits from your own wardrobe and save your favourites."
            action="Generate outfits"
            onAction={() => onNavigate("outfits")}
          />
        ) : (
          <div className="space-y-3">
            {favorites.map((o) => (
              <Card
                key={o.id}
                className="border-[#E9DCFB] rounded-2xl sm-shadow-soft bg-white"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#7041C8] flex items-center justify-center text-white">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#241638] truncate">
                      {o.name}
                    </p>
                    <p className="text-xs text-[#7A6890] capitalize">
                      {o.occasion}
                    </p>
                  </div>
                  <Badge className="bg-[#F5DCEB] text-[#7041C8] border-0 font-semibold">
                    {o.itemIds.length} pieces
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {upcoming.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Upcoming Plans
          </h2>
          {upcoming.map((p) => {
            const outfit = outfits.find((o) => o.id === p.outfitId);
            return (
              <Card
                key={p.id}
                className="border-[#E9DCFB] rounded-2xl sm-shadow-soft bg-white"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#B58AF0] flex items-center justify-center text-white">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#241638] truncate">
                      {outfit?.name || "Planned outfit"}
                    </p>
                    <p className="text-xs text-[#7A6890]">
                      {new Date(p.date).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white/25 backdrop-blur px-3 py-2 text-center">
      <p className="text-lg font-bold text-white">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-white/85">
        {label}
      </p>
    </div>
  );
}

function EmptyCard({
  title,
  body,
  action,
  onAction,
}: {
  title: string;
  body: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <Card className="border border-dashed border-[#B58AF0] bg-[#F5DCEB]/60 rounded-2xl">
      <CardContent className="p-6 text-center space-y-2">
        <p className="font-semibold text-[#241638]">{title}</p>
        <p className="text-xs text-[#7A6890]">{body}</p>
        <Button
          onClick={onAction}
          size="sm"
          className="mt-2 bg-[#7041C8] hover:bg-[#5A2FA8] rounded-xl text-white font-semibold"
        >
          {action}
        </Button>
      </CardContent>
    </Card>
  );
}