import type { Category, ClothingItem, Occasion } from "@/store/app-store";

const OCCASION_WEIGHTS: Record<Occasion, Partial<Record<Category, number>>> = {
  casual: { tops: 3, trousers: 3, shoes: 2, bags: 1, accessories: 1, jackets: 1 },
  work: { tops: 3, trousers: 3, jackets: 2, shoes: 2, bags: 1, accessories: 1 },
  family: { tops: 3, trousers: 2, skirts: 2, dresses: 2, shoes: 2, bags: 1 },
  party: { dresses: 3, skirts: 2, tops: 2, shoes: 3, bags: 2, accessories: 2 },
  formal: { dresses: 3, jackets: 3, trousers: 2, shoes: 3, bags: 2, accessories: 2 },
  travel: { tops: 3, trousers: 3, shoes: 2, jackets: 2, bags: 2, accessories: 1 },
  celebration: { dresses: 3, skirts: 2, tops: 2, shoes: 3, bags: 2, accessories: 3 },
};

const NEUTRALS = ["black", "white", "ivory", "beige", "grey", "gray", "navy", "cream", "tan", "brown"];

function isNeutral(color: string) {
  const c = color.toLowerCase();
  return NEUTRALS.some((n) => c.includes(n));
}

function colorHarmony(a: string, b: string) {
  if (!a || !b) return 1;
  if (a.toLowerCase() === b.toLowerCase()) return 2;
  if (isNeutral(a) || isNeutral(b)) return 3;
  return 1;
}

export interface Suggestion {
  id: string;
  itemIds: string[];
  occasion: Occasion;
  score: number;
  reason: string;
}

export function generateOutfits(
  items: ClothingItem[],
  occasion: Occasion,
  allowed: Category[],
  count = 3
): Suggestion[] {
  const pool = items.filter((i) => allowed.includes(i.category));
  if (pool.length < 2) return [];

  const byCat: Record<string, ClothingItem[]> = {};
  for (const item of pool) {
    byCat[item.category] = byCat[item.category] || [];
    byCat[item.category].push(item);
  }

  const weights = OCCASION_WEIGHTS[occasion] || {};
  const suggestions: Suggestion[] = [];
  const seen = new Set<string>();

  const categories = Object.keys(byCat);

  for (let attempt = 0; attempt < 60 && suggestions.length < count; attempt++) {
    const chosen: ClothingItem[] = [];
    const shuffled = [...categories].sort(() => Math.random() - 0.5);
    for (const cat of shuffled) {
      const options = byCat[cat];
      if (!options || options.length === 0) continue;
      const pick = options[Math.floor(Math.random() * options.length)];
      chosen.push(pick);
      if (chosen.length >= 4) break;
    }
    if (chosen.length < 2) continue;

    const key = chosen
      .map((c) => c.id)
      .sort()
      .join("-");
    if (seen.has(key)) continue;
    seen.add(key);

    let score = 0;
    for (const item of chosen) {
      score += weights[item.category] ?? 1;
    }
    for (let i = 0; i < chosen.length; i++) {
      for (let j = i + 1; j < chosen.length; j++) {
        score += colorHarmony(chosen[i].color, chosen[j].color);
      }
    }

    const colorNote = chosen
      .map((c) => c.color)
      .filter(Boolean)
      .slice(0, 3)
      .join(", ");

    const reason = `Pairs your ${chosen
      .map((c) => c.name)
      .slice(0, 3)
      .join(", ")} for a ${occasion} look. ${
      colorNote ? `Colour story: ${colorNote}.` : ""
    } Balanced across ${chosen.length} pieces.`;

    suggestions.push({
      id: key,
      itemIds: chosen.map((c) => c.id),
      occasion,
      score,
      reason,
    });
  }

  return suggestions.sort((a, b) => b.score - a.score).slice(0, count);
}

export function assistantReply(
  question: string,
  items: ClothingItem[],
  outfits: { name: string; occasion: Occasion }[]
): string {
  const q = question.toLowerCase();

  if (items.length === 0) {
    return "Your wardrobe is empty right now. Add a few pieces in the Closet tab and I can start building real outfit combinations from your own clothes.";
  }

  if (q.includes("colour") || q.includes("color") || q.includes("match")) {
    const colors = Array.from(new Set(items.map((i) => i.color).filter(Boolean)));
    return `You have ${colors.length} colours in your wardrobe: ${colors
      .slice(0, 6)
      .join(", ")}. A safe rule: anchor the look with a neutral (black, ivory, beige, navy) and add one accent colour. Try pairing your ${items[0].name} with something neutral for an easy, polished result.`;
  }

  if (q.includes("work") || q.includes("office")) {
    const work = items.filter((i) =>
      ["tops", "trousers", "jackets", "shoes"].includes(i.category)
    );
    return work.length
      ? `For work, I'd build around ${work
          .slice(0, 3)
          .map((i) => i.name)
          .join(", ")}. Keep the palette tight — two neutrals plus one accent — and add a structured jacket to sharpen the silhouette.`
      : "You don't have work-appropriate pieces yet. Add a top, trousers and a jacket to your closet and I'll assemble a full office look.";
  }

  if (q.includes("party") || q.includes("night")) {
    const party = items.filter((i) =>
      ["dresses", "skirts", "shoes", "accessories", "bags"].includes(i.category)
    );
    return party.length
      ? `Party-ready pieces you own: ${party
          .slice(0, 4)
          .map((i) => i.name)
          .join(", ")}. Go bold with one statement item and keep everything else minimal.`
      : "Add a dress or a statement accessory and I can put together a party outfit for you.";
  }

  if (q.includes("travel") || q.includes("trip")) {
    return `For travel, layer light pieces you can re-wear. From your closet, ${items
      .slice(0, 3)
      .map((i) => i.name)
      .join(", ")} are good starting points. Stick to one colour family so everything mixes.`;
  }

  if (q.includes("organise") || q.includes("organize") || q.includes("wardrobe")) {
    const counts = items.reduce<Record<string, number>>((acc, i) => {
      acc[i.category] = (acc[i.category] || 0) + 1;
      return acc;
    }, {});
    const summary = Object.entries(counts)
      .map(([k, v]) => `${v} ${k}`)
      .join(", ");
    return `Your wardrobe currently holds ${items.length} items: ${summary}. A good next step is to fill any category with fewer than 2 pieces so outfits have more variety.`;
  }

  if (q.includes("outfit") || q.includes("wear")) {
    return `You've saved ${outfits.length} outfit${
      outfits.length === 1 ? "" : "s"
    }. Open the Outfits tab and tap Generate — I'll combine your real wardrobe pieces based on the occasion you pick.`;
  }

  return `Here's what I can see: ${items.length} items in your closet and ${outfits.length} saved outfits. Ask me about colour matching, work looks, party outfits, travel packing or how to organise your wardrobe.`;
}