import { useRef, useState } from "react";
import {
  Send,
  Sparkles,
  Loader2,
  MessageCircle,
  Lightbulb,
} from "lucide-react";
import { useApp, CATEGORIES } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Msg = { id: string; role: "user" | "ai"; text: string };

const SUGGESTIONS = [
  "What can I wear to work?",
  "How do I style my lavender pieces?",
  "Suggest a casual weekend outfit",
  "Which colours go with blush pink?",
];

export function AssistantScreen() {
  const { items, user } = useApp();
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "intro",
      role: "ai",
      text: `Hi ${user?.name?.split(" ")[0] || "there"}! I'm your StyleMate assistant. Ask me how to combine your clothes, coordinate colours or plan an outfit.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const respond = (q: string): string => {
    const lower = q.toLowerCase();
    if (items.length === 0) {
      return "Your closet is empty right now — add a few clothing items and I'll build outfits from what you actually own.";
    }

    const byCat = (cat: string) => items.filter((i) => i.category === cat);

    if (lower.includes("work") || lower.includes("office")) {
      const tops = byCat("tops");
      const bottoms = [...byCat("trousers"), ...byCat("skirts")];
      const shoes = byCat("shoes");
      if (tops.length && bottoms.length) {
        return `For work, try your ${tops[0].name} with ${
          bottoms[0].name
        }${shoes.length ? ` and ${shoes[0].name}` : ""}. Keep the palette calm — ${
          tops[0].color || "a neutral"
        } with ${bottoms[0].color || "a deeper tone"} reads polished.`;
      }
    }

    if (lower.includes("casual") || lower.includes("weekend")) {
      const tops = byCat("tops");
      const bottoms = [...byCat("trousers"), ...byCat("skirts")];
      if (tops.length && bottoms.length) {
        return `A relaxed weekend look: ${tops[tops.length - 1].name} + ${
          bottoms[bottoms.length - 1].name
        }. Add sneakers or flats and a light jacket if it's cooler.`;
      }
    }

    if (lower.includes("colour") || lower.includes("color")) {
      const colors = Array.from(
        new Set(items.map((i) => i.color).filter(Boolean))
      );
      if (colors.length) {
        return `You own pieces in ${colors.join(
          ", "
        )}. Pair one bold colour with a neutral (ivory, cream, black) and repeat the accent once more in shoes or a bag for balance.`;
      }
    }

    if (lower.includes("lavender") || lower.includes("purple")) {
      const purple = items.filter((i) =>
        (i.color || "").toLowerCase().includes("lav")
      );
      if (purple.length) {
        return `Your ${purple[0].name} works beautifully with cream, soft grey or blush pink. Keep metals warm (gold) to flatter lavender.`;
      }
    }

    if (lower.includes("party") || lower.includes("evening")) {
      const dresses = byCat("dresses");
      const shoes = byCat("shoes");
      if (dresses.length) {
        return `For an evening out, your ${dresses[0].name}${
          shoes.length ? ` with ${shoes[0].name}` : ""
        } is a strong choice. Add a clutch and a single statement accessory.`;
      }
    }

    const random = items[Math.floor(Math.random() * items.length)];
    return `Based on your wardrobe, start with your ${random.name}. Build the rest of the outfit around its ${
      random.color || "tone"
    } and keep to 3 colours max for a clean look.`;
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", text: q };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const reply: Msg = {
        id: `a-${Date.now()}`,
        role: "ai",
        text: respond(q),
      };
      setMessages((m) => [...m, reply]);
      setThinking(false);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }, 700);
  };

  return (
    <div className="px-5 pt-8 pb-6 flex flex-col h-screen">
      <header className="flex items-center gap-3 mb-4">
        <div className="h-12 w-12 rounded-2xl sm-gradient-primary flex items-center justify-center text-white sm-shadow">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#241638]">
            Style Assistant
          </h1>
          <p className="text-xs text-[#7A6890]">
            Personalised styling from your closet
          </p>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 pb-3"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex",
              m.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                m.role === "user"
                  ? "bg-[#7041C8] text-white rounded-br-md"
                  : "bg-white border border-[#E9DCFB] text-[#241638] rounded-bl-md sm-shadow-soft"
              )}
            >
              {m.role === "ai" && (
                <div className="flex items-center gap-1.5 mb-1 text-[10px] uppercase tracking-widest text-[#7041C8] font-semibold">
                  <MessageCircle className="h-3 w-3" /> StyleMate AI
                </div>
              )}
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#E9DCFB] rounded-2xl rounded-bl-md px-4 py-3 sm-shadow-soft flex items-center gap-2 text-sm text-[#7A6890]">
              <Loader2 className="h-4 w-4 animate-spin text-[#7041C8]" />
              Styling your answer...
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3 pt-2">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#F1E8FF] text-[#452477] border border-[#E9DCFB] hover:bg-[#E9DCFB] flex items-center gap-1"
            >
              <Lightbulb className="h-3 w-3 text-[#7041C8]" />
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="Ask about outfits, colours, planning..."
            className="h-12 rounded-2xl bg-white border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
          />
          <Button
            onClick={() => send(input)}
            disabled={thinking}
            className="h-12 w-12 rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white shrink-0 p-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-[10px] text-center text-[#A795C0]">
          Rule-based assistant using your wardrobe data. Connect an LLM API for
          richer answers.
        </p>
      </div>
    </div>
  );
}