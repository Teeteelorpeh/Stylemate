import { useState } from "react";
import {
  Sparkles,
  Mail,
  User,
  ArrowRight,
  Loader2,
  Heart,
  Shirt,
  CalendarDays,
} from "lucide-react";
import { useApp } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const HERO_IMG =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80";

export function AuthScreen() {
  const { signIn } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      signIn(name, email);
      toast.success("Welcome to StyleMate!");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF8] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="h-20 w-20 mx-auto rounded-3xl sm-gradient-primary flex items-center justify-center text-white sm-shadow">
            <Sparkles className="h-9 w-9" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-[#241638]">
            StyleMate
          </h1>
          <p className="text-sm text-[#7041C8] tracking-[0.2em] uppercase font-semibold">
            Organise. Plan. Look Amazing!
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden sm-shadow border border-[#E9DCFB] bg-white">
          <div className="relative h-40">
            <img
              src={HERO_IMG}
              alt="Fashion wardrobe"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#7041C8]/85 via-[#7041C8]/70 to-[#B58AF0]/70" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
              <p className="font-serif text-2xl font-bold leading-tight">
                Welcome to StyleMate!
              </p>
              <p className="text-xs text-white/90 mt-1">
                Your personal wardrobe organiser, outfit planner and AI stylist.
              </p>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <Feature icon={Shirt} label="Closet" />
              <Feature icon={Heart} label="Outfits" />
              <Feature icon={CalendarDays} label="Planner" />
            </div>

            <div className="space-y-2">
              <Label className="text-[#241638] text-xs font-semibold">
                Your name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7041C8]" />
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amelia"
                  className="pl-9 h-12 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[#241638] text-xs font-semibold">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7041C8]" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submit()}
                  placeholder="you@example.com"
                  className="pl-9 h-12 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
              </div>
            </div>

            <Button
              onClick={submit}
              disabled={loading}
              className="w-full rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] h-12 font-semibold text-white sm-shadow"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Setting up...
                </>
              ) : (
                <>
                  Continue <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E9DCFB]" />
              <span className="text-[10px] uppercase tracking-widest text-[#A795C0]">
                or
              </span>
              <div className="h-px flex-1 bg-[#E9DCFB]" />
            </div>

            <Button
              variant="outline"
              onClick={() => {
                setName("Guest Stylist");
                setEmail("guest@stylemate.app");
                toast.success("Guest details filled in");
              }}
              className="w-full rounded-2xl h-11 border-[#B58AF0] bg-[#F1E8FF] text-[#452477] hover:bg-[#E9DCFB] font-semibold"
            >
              Continue as guest
            </Button>

            <p className="text-[11px] text-center text-[#7A6890] leading-relaxed">
              Demo authentication — your wardrobe is stored privately in this
              browser and never shared between profiles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({
  icon: Icon,
  label,
}: {
  icon: typeof Shirt;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-[#F1E8FF] border border-[#E9DCFB] py-3 flex flex-col items-center gap-1">
      <Icon className="h-4 w-4 text-[#7041C8]" />
      <span className="text-[10px] font-semibold text-[#452477]">{label}</span>
    </div>
  );
}