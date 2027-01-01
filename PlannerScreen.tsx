import { useMemo, useState } from "react";
import {
  CalendarDays,
  Plus,
  Trash2,
  X,
  Sparkles,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  CalendarPlus,
} from "lucide-react";
import { useApp, OCCASIONS } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const EMPTY_IMG =
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export function PlannerScreen() {
  const { plans, outfits, addPlan, deletePlan, items } = useApp();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [outfitId, setOutfitId] = useState("");
  const [occasion, setOccasion] = useState("casual");

  const today = new Date();
  const [viewMonth, setViewMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDay, setSelectedDay] = useState<string>(
    today.toISOString().slice(0, 10)
  );

  const sorted = useMemo(
    () => [...plans].sort((a, b) => a.date.localeCompare(b.date)),
    [plans]
  );

  const upcoming = sorted.filter(
    (p) => new Date(p.date) >= new Date(new Date().toDateString())
  );
  const past = sorted.filter(
    (p) => new Date(p.date) < new Date(new Date().toDateString())
  );

  const planByDate = useMemo(() => {
    const map: Record<string, typeof plans> = {};
    for (const p of plans) {
      if (!map[p.date]) map[p.date] = [];
      map[p.date].push(p);
    }
    return map;
  }, [plans]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      cells.push(iso);
    }
    return cells;
  }, [viewMonth]);

  const monthLabel = viewMonth.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  const changeMonth = (delta: number) => {
    setViewMonth(
      new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1)
    );
  };

  const openForDate = (iso: string) => {
    setDate(iso);
    setOpen(true);
  };

  const save = () => {
    if (!outfitId) {
      toast.error("Choose an outfit to plan.");
      return;
    }
    addPlan({ date, outfitId, occasion });
    toast.success("Outfit planned");
    setOpen(false);
    setOutfitId("");
  };

  const selectedPlans = planByDate[selectedDay] || [];

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#241638]">
            Planner
          </h1>
          <p className="text-sm text-[#7A6890] mt-1">
            Plan your looks by date
          </p>
        </div>
        <Button
          onClick={() => openForDate(selectedDay)}
          className="rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold sm-shadow"
        >
          <Plus className="h-4 w-4 mr-1" /> Plan
        </Button>
      </header>

      <Card className="border-0 sm-gradient-primary text-white rounded-3xl sm-shadow overflow-hidden">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center">
            <CalendarDays className="h-7 w-7 text-white" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest text-white/80 font-semibold">
              Upcoming
            </p>
            <p className="font-serif text-3xl font-bold leading-none mt-1">
              {upcoming.length}
            </p>
            <p className="text-xs text-white/85 mt-1">
              planned {upcoming.length === 1 ? "look" : "looks"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Calendar */}
      <Card className="border-[#E9DCFB] rounded-3xl bg-white sm-shadow-soft">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => changeMonth(-1)}
              className="h-9 w-9 rounded-full bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center hover:bg-[#E9DCFB]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="font-serif text-lg font-bold text-[#241638]">
              {monthLabel}
            </p>
            <button
              onClick={() => changeMonth(1)}
              className="h-9 w-9 rounded-full bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center hover:bg-[#E9DCFB]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {WEEKDAYS.map((d, i) => (
              <div
                key={i}
                className="text-center text-[10px] font-semibold text-[#A795C0] py-1"
              >
                {d}
              </div>
            ))}
            {calendarDays.map((iso, i) => {
              if (!iso)
                return <div key={`empty-${i}`} className="h-10" />;
              const dayNum = Number(iso.slice(-2));
              const hasPlan = !!planByDate[iso];
              const isSelected = iso === selectedDay;
              const isToday = iso === today.toISOString().slice(0, 10);
              return (
                <button
                  key={iso}
                  onClick={() => setSelectedDay(iso)}
                  className={cn(
                    "h-10 rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-colors relative",
                    isSelected
                      ? "bg-[#7041C8] text-white"
                      : hasPlan
                      ? "bg-[#F5DCEB] text-[#452477] hover:bg-[#E9DCFB]"
                      : "bg-[#FFFCF8] text-[#241638] hover:bg-[#F1E8FF]",
                    isToday && !isSelected && "ring-1 ring-[#B58AF0]"
                  )}
                >
                  {dayNum}
                  {hasPlan && (
                    <span
                      className={cn(
                        "absolute bottom-1 h-1 w-1 rounded-full",
                        isSelected ? "bg-white" : "bg-[#7041C8]"
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <span className="flex items-center gap-1.5 text-[10px] text-[#7A6890]">
              <span className="h-2 w-2 rounded-full bg-[#F5DCEB] border border-[#B58AF0]" />
              Has plan
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-[#7A6890]">
              <span className="h-2 w-2 rounded-full bg-[#7041C8]" />
              Selected
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-[#7A6890]">
              <span className="h-2 w-2 rounded-full ring-1 ring-[#B58AF0]" />
              Today
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Selected day plans */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            {new Date(selectedDay).toLocaleDateString(undefined, {
              weekday: "long",
              day: "numeric",
              month: "short",
            })}
          </h2>
          <button
            onClick={() => openForDate(selectedDay)}
            className="text-xs font-semibold text-[#7041C8] flex items-center gap-1 hover:text-[#5A2FA8]"
          >
            <CalendarPlus className="h-3.5 w-3.5" /> Add
          </button>
        </div>

        {selectedPlans.length === 0 ? (
          <Card className="border border-dashed border-[#B58AF0] bg-[#F1E8FF] rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <span className="h-14 w-14 rounded-2xl bg-[#7041C8] flex items-center justify-center text-white mx-auto">
                <Clock className="h-6 w-6" />
              </span>
              <p className="font-semibold text-[#241638]">
                Nothing planned for this day
              </p>
              <p className="text-xs text-[#7A6890]">
                Assign a saved outfit to this date to see it here.
              </p>
              <Button
                onClick={() => openForDate(selectedDay)}
                className="rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
              >
                <Plus className="h-4 w-4 mr-2" /> Plan an outfit
              </Button>
            </CardContent>
          </Card>
        ) : (
          selectedPlans.map((p) => {
            const outfit = outfits.find((o) => o.id === p.outfitId);
            return (
              <Card
                key={p.id}
                className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-[#7041C8] text-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] uppercase">
                      {new Date(p.date).toLocaleDateString(undefined, {
                        month: "short",
                      })}
                    </span>
                    <span className="text-lg font-bold leading-none">
                      {new Date(p.date).getDate()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#241638] truncate">
                      {outfit?.name || "Planned outfit"}
                    </p>
                    <p className="text-xs text-[#7A6890] capitalize">
                      {OCCASIONS.find((o) => o.key === p.occasion)?.emoji}{" "}
                      {p.occasion}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      deletePlan(p.id);
                      toast.success("Plan removed");
                    }}
                    className="h-8 w-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </CardContent>
              </Card>
            );
          })
        )}
      </section>

      {/* Upcoming */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-[#241638]">
          Upcoming Plans
        </h2>
        {upcoming.length === 0 ? (
          <Card className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft overflow-hidden">
            <div className="relative h-36">
              <img
                src={EMPTY_IMG}
                alt="Plan your outfits"
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#7041C8]/80 to-[#B58AF0]/70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-16 w-16 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
            <CardContent className="p-5 text-center space-y-2">
              <p className="font-semibold text-[#241638]">
                No upcoming plans yet
              </p>
              <p className="text-xs text-[#7A6890] leading-relaxed">
                Pick a date on the calendar and assign one of your saved looks
                to stay organised.
              </p>
            </CardContent>
          </Card>
        ) : (
          upcoming.map((p) => {
            const outfit = outfits.find((o) => o.id === p.outfitId);
            return (
              <Card
                key={p.id}
                className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-[#7041C8] text-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] uppercase">
                      {new Date(p.date).toLocaleDateString(undefined, {
                        month: "short",
                      })}
                    </span>
                    <span className="text-lg font-bold leading-none">
                      {new Date(p.date).getDate()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#241638] truncate">
                      {outfit?.name || "Planned outfit"}
                    </p>
                    <p className="text-xs text-[#7A6890] capitalize">
                      {OCCASIONS.find((o) => o.key === p.occasion)?.emoji}{" "}
                      {p.occasion}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      deletePlan(p.id);
                      toast.success("Plan removed");
                    }}
                    className="h-8 w-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </CardContent>
              </Card>
            );
          })
        )}
      </section>

      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            Past
          </h2>
          {past.map((p) => {
            const outfit = outfits.find((o) => o.id === p.outfitId);
            return (
              <Card
                key={p.id}
                className="border-[#E9DCFB] rounded-2xl bg-[#FFFCF8]"
              >
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center shrink-0">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#241638] truncate">
                      {outfit?.name || "Planned outfit"}
                    </p>
                    <p className="text-[11px] text-[#7A6890]">
                      {new Date(p.date).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => deletePlan(p.id)}
                    className="h-8 w-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </section>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#241638]/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-t-3xl max-h-[92vh] overflow-y-auto sm-fade-up">
            <div className="sticky top-0 bg-white border-b border-[#E9DCFB] px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#241638]">
                Plan an Outfit
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="h-9 w-9 rounded-full bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center hover:bg-[#E9DCFB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-5">
              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Date
                </Label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Occasion
                </Label>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((o) => (
                    <button
                      key={o.key}
                      onClick={() => setOccasion(o.key)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors",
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
                <Label className="text-[#241638] text-xs font-semibold">
                  Outfit
                </Label>
                {outfits.length === 0 ? (
                  <p className="text-xs text-[#7A6890] bg-[#F1E8FF] rounded-xl p-3">
                    No saved outfits yet. Generate and save one from the AI
                    Outfits tab first.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {outfits.map((o) => {
                      const active = outfitId === o.id;
                      return (
                        <button
                          key={o.id}
                          onClick={() => setOutfitId(o.id)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-colors",
                            active
                              ? "bg-[#7041C8] text-white border-[#7041C8]"
                              : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
                          )}
                        >
                          <span
                            className={cn(
                              "h-9 w-9 rounded-lg flex items-center justify-center",
                              active
                                ? "bg-white/25 text-white"
                                : "bg-white text-[#7041C8]"
                            )}
                          >
                            <Sparkles className="h-4 w-4" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-semibold truncate">
                              {o.name}
                            </span>
                            <span
                              className={cn(
                                "block text-[11px] capitalize",
                                active ? "text-white/80" : "text-[#7A6890]"
                              )}
                            >
                              {o.itemIds.length} pieces · {o.occasion}
                            </span>
                          </span>
                          {active && <Check className="h-4 w-4" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pb-2">
                <Button
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-2xl h-12 border-[#B58AF0] bg-[#F1E8FF] text-[#452477] hover:bg-[#E9DCFB] font-semibold"
                >
                  Cancel
                </Button>
                <Button
                  onClick={save}
                  className="flex-1 rounded-2xl h-12 bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
                >
                  Save Plan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}