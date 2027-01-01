import { useRef, useState } from "react";
import {
  User,
  Mail,
  Crown,
  Bell,
  LogOut,
  Upload,
  ChevronRight,
  Sparkles,
  Heart,
  CalendarDays,
  ShoppingBag,
  Lightbulb,
  MessageCircle,
  Shield,
  Pencil,
  Check,
  X,
  Palette,
  Sparkle,
} from "lucide-react";
import { useApp } from "@/store/app-store";
import type { TabKey } from "@/App";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STYLE_PREFS = [
  { key: "minimal", label: "Minimal", emoji: "🤍" },
  { key: "classic", label: "Classic", emoji: "🖤" },
  { key: "romantic", label: "Romantic", emoji: "🌸" },
  { key: "bold", label: "Bold", emoji: "🔥" },
  { key: "boho", label: "Boho", emoji: "🌿" },
  { key: "sporty", label: "Sporty", emoji: "⚡" },
];

export function ProfileScreen({
  onNavigate,
}: {
  onNavigate: (t: TabKey) => void;
}) {
  const {
    user,
    items,
    outfits,
    plans,
    wishlist,
    updateUser,
    signOut,
  } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notifications, setNotifications] = useState(true);
  const [styleAlerts, setStyleAlerts] = useState(true);
  const [prefs, setPrefs] = useState<string[]>(
    user?.preferences || ["minimal", "classic"]
  );
  const fileRef = useRef<HTMLInputElement>(null);

  const handleAvatar = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateUser({ avatar: String(reader.result) });
      toast.success("Profile picture updated");
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    updateUser({ name: name.trim(), email: email.trim() });
    toast.success("Profile saved");
    setEditing(false);
  };

  const togglePref = (key: string) => {
    setPrefs((prev) => {
      const next = prev.includes(key)
        ? prev.filter((k) => k !== key)
        : [...prev, key];
      updateUser({ preferences: next });
      return next;
    });
  };

  const stats = [
    { label: "Items", value: items.length, icon: Sparkles },
    { label: "Outfits", value: outfits.length, icon: Heart },
    { label: "Plans", value: plans.length, icon: CalendarDays },
    { label: "Wishlist", value: wishlist.length, icon: ShoppingBag },
  ];

  const links: { key: TabKey; label: string; icon: typeof Sparkles }[] = [
    { key: "outfits", label: "AI Outfit Generator", icon: Sparkles },
    { key: "planner", label: "Outfit Planner", icon: CalendarDays },
    { key: "assistant", label: "Style Assistant", icon: MessageCircle },
    { key: "inspiration", label: "Style Inspiration", icon: Lightbulb },
    { key: "wishlist", label: "Shopping Wishlist", icon: ShoppingBag },
    { key: "premium", label: "Premium Plan", icon: Crown },
  ];

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header>
        <h1 className="font-serif text-3xl font-bold text-[#241638]">
          Profile
        </h1>
        <p className="text-sm text-[#7A6890] mt-1">
          Your style identity and settings
        </p>
      </header>

      {/* Avatar card */}
      <Card className="border-0 sm-gradient-primary text-white rounded-3xl sm-shadow overflow-hidden">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="h-20 w-20 rounded-full bg-white/25 backdrop-blur flex items-center justify-center text-3xl font-bold overflow-hidden border-2 border-white/40">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                (user?.name?.[0] || "S").toUpperCase()
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-white text-[#7041C8] flex items-center justify-center shadow-md hover:bg-[#F1E8FF]"
              aria-label="Upload profile picture"
            >
              <Upload className="h-3.5 w-3.5" />
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleAvatar(f);
            }}
          />
          <div className="min-w-0 flex-1">
            <p className="font-serif text-2xl font-bold truncate">
              {user?.name || "Style Lover"}
            </p>
            <p className="text-xs text-white/85 truncate">
              {user?.email || "you@example.com"}
            </p>
            <span className="inline-flex items-center gap-1 mt-2 text-[10px] uppercase tracking-widest bg-white/25 backdrop-blur px-2 py-1 rounded-full font-semibold">
              <Crown className="h-3 w-3" />
              {user?.premium ? "Premium" : "Free plan"}
            </span>
          </div>
        </CardContent>
        <div className="px-6 pb-5">
          <Button
            onClick={() => fileRef.current?.click()}
            className="w-full rounded-2xl bg-white text-[#7041C8] hover:bg-[#F1E8FF] h-11 font-semibold"
          >
            <Upload className="h-4 w-4 mr-2" /> Upload Profile Picture
          </Button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl bg-[#F1E8FF] border border-[#E9DCFB] p-3 flex flex-col items-center gap-1"
          >
            <Icon className="h-4 w-4 text-[#7041C8]" />
            <p className="text-lg font-bold text-[#241638] leading-none">
              {value}
            </p>
            <p className="text-[10px] text-[#7A6890]">{label}</p>
          </div>
        ))}
      </div>

      {/* Personal info */}
      <Card className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-[#241638]">
              Personal Information
            </h2>
            {!editing ? (
              <button
                onClick={() => {
                  setName(user?.name || "");
                  setEmail(user?.email || "");
                  setEditing(true);
                }}
                className="text-xs font-semibold text-[#7041C8] flex items-center gap-1 hover:text-[#5A2FA8]"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
            ) : (
              <button
                onClick={() => setEditing(false)}
                className="text-xs font-semibold text-[#7A6890] flex items-center gap-1 hover:text-[#241638]"
              >
                <X className="h-3.5 w-3.5" /> Cancel
              </button>
            )}
          </div>

          {!editing ? (
            <div className="space-y-3">
              <InfoRow
                icon={User}
                label="Name"
                value={user?.name || "Not set"}
              />
              <InfoRow
                icon={Mail}
                label="Email"
                value={user?.email || "Not set"}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7041C8]" />
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="pl-9 h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="pl-9 h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                  />
                </div>
              </div>
              <Button
                onClick={saveProfile}
                className="w-full rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white h-11 font-semibold"
              >
                <Check className="h-4 w-4 mr-2" /> Save Changes
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Style preferences */}
      <Card className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-[#7041C8]" />
            <h2 className="font-serif text-lg font-bold text-[#241638]">
              Style Preferences
            </h2>
          </div>
          <p className="text-xs text-[#7A6890]">
            Pick the aesthetics you love — we'll tailor suggestions.
          </p>
          <div className="flex flex-wrap gap-2">
            {STYLE_PREFS.map((p) => {
              const active = prefs.includes(p.key);
              return (
                <button
                  key={p.key}
                  onClick={() => togglePref(p.key)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1",
                    active
                      ? "bg-[#7041C8] text-white border-[#7041C8]"
                      : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
                  )}
                >
                  <span>{p.emoji}</span>
                  {p.label}
                  {active && <Check className="h-3 w-3" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#7041C8]" />
            <h2 className="font-serif text-lg font-bold text-[#241638]">
              Notifications
            </h2>
          </div>
          <ToggleRow
            label="Outfit reminders"
            body="Get a nudge to plan tomorrow's look."
            checked={notifications}
            onChange={setNotifications}
          />
          <ToggleRow
            label="Style alerts"
            body="Seasonal tips and new inspiration."
            checked={styleAlerts}
            onChange={setStyleAlerts}
          />
        </CardContent>
      </Card>

      {/* Account links */}
      <Card className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft">
        <CardContent className="p-2">
          <p className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-widest font-semibold text-[#A795C0]">
            Account
          </p>
          {links.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-[#F1E8FF] transition-colors"
            >
              <span className="h-9 w-9 rounded-xl bg-[#F1E8FF] flex items-center justify-center text-[#7041C8]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1 text-left text-sm font-semibold text-[#241638]">
                {label}
              </span>
              <ChevronRight className="h-4 w-4 text-[#B58AF0]" />
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card className="border-[#E9DCFB] rounded-2xl bg-[#F1E8FF]">
        <CardContent className="p-5 flex items-start gap-3">
          <span className="h-10 w-10 rounded-xl bg-[#7041C8] flex items-center justify-center text-white shrink-0">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-[#241638] text-sm">
              Your data is private
            </p>
            <p className="text-xs text-[#7A6890] mt-0.5 leading-relaxed">
              Your wardrobe, outfits and plans are stored locally in this
              browser and never shared with other users.
            </p>
          </div>
        </CardContent>
      </Card>

      <Button
        variant="outline"
        onClick={() => {
          signOut();
          toast.success("Signed out");
        }}
        className="w-full rounded-2xl h-12 border-[#B58AF0] bg-white text-[#7041C8] hover:bg-[#F1E8FF] font-semibold"
      >
        <LogOut className="h-4 w-4 mr-2" /> Sign Out
      </Button>

      <div className="flex items-center justify-center gap-2 pt-2 pb-2">
        <Sparkle className="h-3.5 w-3.5 text-[#B58AF0]" />
        <p className="text-[10px] text-[#A795C0]">
          StyleMate · Organise. Plan. Look Amazing!
        </p>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#FFFCF8] border border-[#E9DCFB] p-3">
      <span className="h-9 w-9 rounded-xl bg-[#F1E8FF] flex items-center justify-center text-[#7041C8] shrink-0">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-widest font-semibold text-[#A795C0]">
          {label}
        </p>
        <p className="text-sm font-semibold text-[#241638] truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  body,
  checked,
  onChange,
}: {
  label: string;
  body: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-semibold",
            checked ? "text-[#241638]" : "text-[#7A6890]"
          )}
        >
          {label}
        </p>
        <p className="text-[11px] text-[#7A6890]">{body}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}