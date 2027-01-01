import { useMemo, useState } from "react";
import {
  Sparkles,
  Heart,
  RefreshCw,
  Loader2,
  Wand2,
  Check,
  Shirt,
} from "lucide-react";
import { useApp, CATEGORIES, OCCASIONS } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function OutfitScreen() {
  const { items, outfits, saveOutfit, toggleFavorite, deleteOutfit, user } =
    useApp();
  const [occasion, setOccasion] = useState("casual");
  const [selectedCats, setSelectedCats] = useState<string[]>([
    "tops",
    "trousers",
    "shoes",
  ]);
  const [generating, setGenerating] = useState(false);
  const [results, setResults] = useState<
    { name: string; itemIds: string[]; reason: string }[]
  >([]);

  const maxResults = user?.premium ? 6 : 3;

  const toggleCat = (key: string) => {
    setSelectedCats((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const generate = () => {
    if (items.length < 2) {
      toast.error("Add at least 2 items to your closet first.");
      return;
    }
    if (selectedCats.length === 0) {
      toast.error("Select at least one clothing category.");
      return;
    }
    setGenerating(true);
    setResults([]);
    setTimeout(() => {
      const pool = items.filter((i) => selectedCats.includes(i.category));
      if (pool.length < 2) {
        toast.error("Not enough items in the selected categories.");
        setGenerating(false);
        return;
      }
      const combos: { name: string; itemIds: string[]; reason: string }[] = [];
      const used = new Set<string>();
      for (let attempt = 0; attempt < 40 && combos.length < maxResults; attempt++) {
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        const pick: typeof pool = [];
        const cats = new Set<string>();
        for (const it of shuffled) {
          if (cats.has(it.category)) continue;
          cats.add(it.category);
          pick.push(it);
          if (pick.length >= 3) break;
        }
        if (pick.length < 2) continue;
        const key = pick
          .map((p) => p.id)
          .sort()
          .join("-");
        if (used.has(key)) continue;
        used.add(key);
        const colors = pick
          .map((p) => p.color)
          .filter(Boolean)
          .join(", ");
        combos.push({
          name: `${pick[0].name.split(" ")[0]} ${occasion} look`,
          itemIds: pick.map((p) => p.id),
          reason: `Pairs your ${pick
            .map((p) => p.category)
            .join(" + ")} for a ${occasion} occasion${
            colors ? `, anchored by ${colors}` : ""
          }.`,
        });
      }
      setResults(combos);
      setGenerating(false);
      if (combos.length === 0) {
        toast.error("Couldn't build a combo — try more categories.");
      }
    }, 900);
  };

  const savedIds = useMemo(() => new Set(outfits.map((o) => o.id)), [outfits]);

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header>
        <h1 className="font-serif text-3xl font-bold text-[#241638]">
          AI Outfits
        </h1>
        <p className="text-sm text-[#7A6890] mt-1">
          Styled from your own wardrobe
        </p>
      </header>

      <Card className="border-[#E9DCFB] rounded-3xl bg-white sm-shadow-soft">
        <CardContent className="p-5 space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#241638] uppercase tracking-wide">
              Occasion
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {OCCASIONS.map((o) => (
                <button
                  key={o.key}
                  onClick={() => setOccasion(o.key)}
                  className={cn(
                    "shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors",
                    occasion === o.key
                      ? "bg-[#7041C8] text-white border-[#7041C8]"
                      : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
                  )}
                >
                  {o.emoji} {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#241638] uppercase tracking-wide">
              Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const active = selectedCats.includes(c.key);
                return (
                  <button
                    key={c.key}
                    onClick={() => toggleCat(c.key)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1",
                      active
                        ? "bg-[#7041C8] text-white border-[#7041C8]"
                        : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
                    )}
                  >
                    {active && <Check className="h-3 w-3" />}
                    {c.emoji} {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            onClick={generate}
            disabled={generating}
            className="w-full rounded-2xl h-12 bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold sm-shadow"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Styling...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 mr-2" /> Generate Outfits
              </>
            )}
          </Button>
          {!user?.premium && (
            <p className="text-[11px] text-center text-[#7A6890]">
              Free plan shows up to 3 suggestions. Upgrade for more.
            </p>
          )}
        </CardContent>
      </Card>

      {generating && (
        <div className="space-y-3">
          {[0, 1].map((i) => (
            <Card
              key={i}
              className="border-[#E9DCFB] rounded-2xl bg-white overflow-hidden"
            >
              <CardContent className="p-4 space-y-3">
                <div className="h-4 w-1/3 rounded-full bg-[#F1E8FF] animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-16 w-16 rounded-xl bg-[#F1E8FF] animate-pulse" />
                  <div className="h-16 w-16 rounded-xl bg-[#F1E8FF] animate-pulse" />
                  <div className="h-16 w-16 rounded-xl bg-[#F1E8FF] animate-pulse" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!generating && results.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Suggestions
          </h2>
          {results.map((r, idx) => (
            <Card
              key={idx}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft overflow-hidden"
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-xl bg-[#7041C8] flex items-center justify-center text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="font-semibold text-[#241638] capitalize flex-1 truncate">
                    {r.name}
                  </p>
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {r.itemIds.map((id) => {
                    const it = items.find((i) => i.id === id);
                    if (!it) return null;
                    return (
                      <div
                        key={id}
                        className="min-w-20 w-20 rounded-xl bg-[#F1E8FF] overflow-hidden border border-[#E9DCFB]"
                      >
                        <div className="h-20 flex items-center justify-center overflow-hidden">
                          {it.image ? (
                            <img
                              src={it.image}
                              alt={it.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-2xl">
                              {
                                CATEGORIES.find((c) => c.key === it.category)
                                  ?.emoji
                              }
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-center text-[#452477] font-semibold py-1 truncate px-1">
                          {it.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-[#7A6890] leading-relaxed">
                  {r.reason}
                </p>
                <Button
                  onClick={() => {
                    saveOutfit({
                      name: r.name,
                      occasion,
                      itemIds: r.itemIds,
                      favorite: false,
                    });
                    toast.success("Outfit saved");
                  }}
                  className="w-full rounded-xl h-10 bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
                >
                  <Heart className="h-4 w-4 mr-2" /> Save Outfit
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Favourite Looks
          </h2>
          <span className="text-xs text-[#7A6890]">
            {outfits.length} saved
          </span>
        </div>
        {outfits.length === 0 ? (
          <Card className="border border-dashed border-[#B58AF0] bg-[#F1E8FF] rounded-2xl">
            <CardContent className="p-6 text-center space-y-2">
              <Shirt className="h-7 w-7 text-[#7041C8] mx-auto" />
              <p className="font-semibold text-[#241638]">
                No saved looks yet
              </p>
              <p className="text-xs text-[#7A6890]">
                Generate an outfit above and save your favourites here.
              </p>
            </CardContent>
          </Card>
        ) : (
          outfits.map((o) => (
            <Card
              key={o.id}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft"
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[#241638] flex-1 truncate">
                    {o.name}
                  </p>
                  <button
                    onClick={() => toggleFavorite(o.id)}
                    className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center transition-colors",
                      o.favorite
                        ? "bg-[#7041C8] text-white"
                        : "bg-[#F1E8FF] text-[#7041C8] hover:bg-[#E9DCFB]"
                    )}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={o.favorite ? "currentColor" : "none"}
                    />
                  </button>
                  <button
                    onClick={() => {
                      deleteOutfit(o.id);
                      toast.success("Outfit removed");
                    }}
                    className="h-8 w-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {o.itemIds.map((id) => {
                    const it = items.find((i) => i.id === id);
                    if (!it) return null;
                    return (
                      <div
                        key={id}
                        className="min-w-16 w-16 rounded-lg bg-[#F1E8FF] overflow-hidden"
                      >
                        <div className="h-16 flex items-center justify-center overflow-hidden">
                          {it.image ? (
                            <img
                              src={it.image}
                              alt={it.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-xl">
                              {
                                CATEGORIES.find((c) => c.key === it.category)
                                  ?.emoji
                              }
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </section>
    </div>
  );
}