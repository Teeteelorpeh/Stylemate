import { Check, Crown, X } from "lucide-react";
import { useApp } from "@/store/app-store";
import type { TabKey } from "@/App";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const FREE = [
  "Basic digital wardrobe",
  "Basic outfit suggestions (3 per search)",
  "Limited saved outfits",
  "Basic outfit calendar",
];

const PREMIUM = [
  "More outfit recommendations (6 per search)",
  "Advanced wardrobe organisation",
  "Unlimited saved outfit collections",
  "Advanced occasion planning",
  "Personalised AI styling assistance",
];

export function PremiumScreen({
  onNavigate,
}: {
  onNavigate: (t: TabKey) => void;
}) {
  const { user, upgrade } = useApp();

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#241638]">
            Plans
          </h1>
          <p className="text-sm text-[#7A6890] mt-1">
            Choose how you style with StyleMate
          </p>
        </div>
        <button
          onClick={() => onNavigate("profile")}
          className="h-9 w-9 rounded-full bg-[#F1E8FF] flex items-center justify-center text-[#7041C8] hover:bg-[#E9DCFB]"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      <Card className="border-0 sm-gradient-primary text-white rounded-3xl sm-shadow overflow-hidden">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5" />
            <span className="text-xs uppercase tracking-widest text-white/80 font-semibold">
              StyleMate Premium
            </span>
          </div>
          <p className="font-serif text-2xl font-bold leading-tight">
            Unlock your full wardrobe potential
          </p>
          <p className="text-sm text-white/85">
            More recommendations, deeper organisation and personalised styling.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card
          className={cn(
            "rounded-3xl bg-white sm-shadow-soft overflow-hidden",
            !user?.premium
              ? "border-[#B58AF0] ring-1 ring-[#E9DCFB]"
              : "border-[#E9DCFB]"
          )}
        >
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-bold text-[#241638]">
                  Free
                </p>
                <p className="text-xs text-[#7A6890]">
                  Everything to get started
                </p>
              </div>
              <p className="font-serif text-2xl font-bold text-[#7041C8]">
                £0
              </p>
            </div>
            <ul className="space-y-2">
              {FREE.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-[#4A3560]"
                >
                  <Check className="h-4 w-4 text-[#B58AF0] mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              disabled
              variant="outline"
              className="w-full rounded-2xl border-[#E9DCFB] bg-[#F1E8FF] text-[#7041C8] h-11 font-semibold"
            >
              {user?.premium ? "Included" : "Current plan"}
            </Button>
          </CardContent>
        </Card>

        <Card
          className={cn(
            "rounded-3xl bg-white sm-shadow-soft overflow-hidden",
            user?.premium
              ? "border-[#7041C8] ring-1 ring-[#B58AF0]"
              : "border-[#E9DCFB]"
          )}
        >
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-bold text-[#241638]">
                  Premium
                </p>
                <p className="text-xs text-[#7A6890]">
                  For the serious stylist
                </p>
              </div>
              <p className="font-serif text-2xl font-bold text-[#7041C8]">
                £6.99
                <span className="text-xs font-medium text-[#7A6890]">
                  /mo
                </span>
              </p>
            </div>
            <ul className="space-y-2">
              {PREMIUM.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-[#4A3560]"
                >
                  <Check className="h-4 w-4 text-[#7041C8] mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              onClick={() => {
                if (user?.premium) {
                  toast.success("You're already on Premium");
                  return;
                }
                upgrade();
                toast.success("Premium activated (demo — no payment taken)");
              }}
              className="w-full rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white h-11 font-semibold sm-shadow"
            >
              {user?.premium ? "Premium active" : "Upgrade to Premium"}
            </Button>
            <p className="text-[10px] text-center text-[#A795C0] leading-relaxed">
              Demo subscription only — no real payment is processed. Connect a
              payment provider (e.g. Stripe) to enable billing.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}