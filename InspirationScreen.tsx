import { Lightbulb, Palette, Sparkles, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const IDEAS = [
  {
    title: "Monochrome Lavender",
    body: "Layer three shades of the same hue — light top, mid skirt, deep shoe — for an effortless column look.",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
    tag: "Colour",
  },
  {
    title: "Blush + Cream",
    body: "Soft blush pink with warm cream reads romantic and works for daytime events and brunch.",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
    tag: "Palette",
  },
  {
    title: "Denim + Silk",
    body: "Contrast textures: pair a relaxed denim bottom with a silk blouse to elevate a casual outfit.",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
    tag: "Texture",
  },
  {
    title: "One Statement Piece",
    body: "Keep everything neutral and let a single bold accessory carry the outfit.",
    img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    tag: "Styling",
  },
];

const PALETTES = [
  { name: "Lavender Dream", colors: ["#7041C8", "#B58AF0", "#F1E8FF", "#FFFCF8"] },
  { name: "Blush Romance", colors: ["#F5DCEB", "#E9DCFB", "#B58AF0", "#7041C8"] },
  { name: "Plum Noir", colors: ["#241638", "#452477", "#7041C8", "#B58AF0"] },
];

export function InspirationScreen() {
  return (
    <div className="px-5 pt-8 pb-6 space-y-6">
      <header>
        <h1 className="font-serif text-3xl font-bold text-[#241638]">
          Inspiration
        </h1>
        <p className="text-sm text-[#7A6890] mt-1">
          Ideas, palettes and styling tips
        </p>
      </header>

      <Card className="border-0 sm-gradient-primary text-white rounded-3xl sm-shadow overflow-hidden">
        <CardContent className="p-6 space-y-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            <span className="text-[11px] uppercase tracking-widest text-white/80 font-semibold">
              Tip of the day
            </span>
          </div>
          <p className="font-serif text-xl font-bold leading-snug">
            Repeat one colour three times across your outfit — top, bottom and
            accessory — for a look that feels intentional.
          </p>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-[#241638]">
          Outfit Ideas
        </h2>
        <div className="space-y-4">
          {IDEAS.map((idea) => (
            <Card
              key={idea.title}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft overflow-hidden"
            >
              <div className="relative h-44">
                <img
                  src={idea.img}
                  alt={idea.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241638]/70 to-transparent" />
                <Badge className="absolute top-3 left-3 bg-white text-[#7041C8] border-0 font-semibold">
                  {idea.tag}
                </Badge>
                <p className="absolute bottom-3 left-4 right-4 font-serif text-lg font-bold text-white">
                  {idea.title}
                </p>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-[#4A3560] leading-relaxed">
                  {idea.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-[#7041C8]" />
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Colour Combinations
          </h2>
        </div>
        <div className="space-y-3">
          {PALETTES.map((p) => (
            <Card
              key={p.name}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft"
            >
              <CardContent className="p-4 space-y-3">
                <p className="text-sm font-semibold text-[#241638]">
                  {p.name}
                </p>
                <div className="flex gap-2">
                  {p.colors.map((c) => (
                    <div
                      key={c}
                      className="h-12 flex-1 rounded-xl border border-[#E9DCFB]"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card className="border-[#E9DCFB] rounded-2xl bg-[#F1E8FF]">
        <CardContent className="p-5 flex items-start gap-3">
          <span className="h-10 w-10 rounded-xl bg-[#7041C8] flex items-center justify-center text-white shrink-0">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-[#241638] text-sm">
              Want personalised ideas?
            </p>
            <p className="text-xs text-[#7A6890] mt-0.5">
              Ask the AI Style Assistant to build looks from your own wardrobe.
            </p>
          </div>
          <Heart className="h-4 w-4 text-[#7041C8] ml-auto shrink-0" />
        </CardContent>
      </Card>
    </div>
  );
}