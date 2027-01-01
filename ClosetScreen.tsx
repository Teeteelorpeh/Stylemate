import { useMemo, useRef, useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  Pencil,
  Upload,
  X,
  Check,
  Shirt,
  ImageOff,
} from "lucide-react";
import { useApp, CATEGORIES, type ClothingItem } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const EMPTY_IMG =
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80";

export function ClosetScreen() {
  const { items, addItem, updateItem, deleteItem } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ClothingItem | null>(null);

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const matchesQuery =
        !query ||
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.description?.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "all" || i.category === filter;
      return matchesQuery && matchesFilter;
    });
  }, [items, query, filter]);

  const startAdd = () => {
    setEditing(null);
    setOpen(true);
  };

  const startEdit = (item: ClothingItem) => {
    setEditing(item);
    setOpen(true);
  };

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#241638]">
            My Closet
          </h1>
          <p className="text-sm text-[#7A6890] mt-1">
            {items.length} {items.length === 1 ? "item" : "items"} in your
            wardrobe
          </p>
        </div>
        <Button
          onClick={startAdd}
          className="rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold sm-shadow"
        >
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </header>

      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7041C8]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your wardrobe..."
            className="pl-9 h-11 rounded-2xl bg-white border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <FilterChip
            label="All"
            active={filter === "all"}
            onClick={() => setFilter("all")}
          />
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.key}
              label={`${c.emoji} ${c.label}`}
              active={filter === c.key}
              onClick={() => setFilter(c.key)}
            />
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <EmptyCloset onAdd={startAdd} />
      ) : filtered.length === 0 ? (
        <Card className="border border-dashed border-[#B58AF0] bg-[#F1E8FF] rounded-2xl">
          <CardContent className="p-8 text-center space-y-2">
            <ImageOff className="h-8 w-8 text-[#7041C8] mx-auto" />
            <p className="font-semibold text-[#241638]">No matches found</p>
            <p className="text-xs text-[#7A6890]">
              Try a different search or category filter.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft overflow-hidden group"
            >
              <div className="relative h-36 bg-[#F1E8FF] flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">
                    {CATEGORIES.find((c) => c.key === item.category)?.emoji}
                  </span>
                )}
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(item)}
                    className="h-7 w-7 rounded-full bg-white text-[#7041C8] flex items-center justify-center shadow hover:bg-[#F1E8FF]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      deleteItem(item.id);
                      toast.success("Item removed");
                    }}
                    className="h-7 w-7 rounded-full bg-white text-rose-500 flex items-center justify-center shadow hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <CardContent className="p-3 space-y-1">
                <p className="text-sm font-semibold text-[#241638] truncate">
                  {item.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F1E8FF] text-[#452477] font-semibold capitalize">
                    {item.category}
                  </span>
                  {item.color && (
                    <span className="text-[10px] text-[#7A6890] truncate">
                      {item.color}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {open && (
        <ItemForm
          editing={editing}
          onClose={() => setOpen(false)}
          onSave={(data) => {
            if (editing) {
              updateItem(editing.id, data);
              toast.success("Item updated");
            } else {
              addItem(data);
              toast.success("Item added to closet");
            }
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors",
        active
          ? "bg-[#7041C8] text-white border-[#7041C8]"
          : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
      )}
    >
      {label}
    </button>
  );
}

function EmptyCloset({ onAdd }: { onAdd: () => void }) {
  return (
    <Card className="border border-[#E9DCFB] rounded-3xl bg-white sm-shadow-soft overflow-hidden">
      <div className="relative h-44">
        <img
          src={EMPTY_IMG}
          alt="Wardrobe"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#7041C8]/80 to-[#B58AF0]/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-20 w-20 rounded-3xl bg-white/25 backdrop-blur flex items-center justify-center">
            <Shirt className="h-10 w-10 text-white" />
          </div>
        </div>
      </div>
      <CardContent className="p-6 text-center space-y-3">
        <p className="font-serif text-xl font-bold text-[#241638]">
          Your closet is empty
        </p>
        <p className="text-sm text-[#7A6890] leading-relaxed">
          Upload photos of the clothes you already own to unlock AI outfit
          suggestions, planning and styling.
        </p>
        <Button
          onClick={onAdd}
          className="w-full rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold h-12 sm-shadow"
        >
          <Plus className="h-4 w-4 mr-2" /> Add Clothing Item
        </Button>
      </CardContent>
    </Card>
  );
}

function ItemForm({
  editing,
  onClose,
  onSave,
}: {
  editing: ClothingItem | null;
  onClose: () => void;
  onSave: (data: Omit<ClothingItem, "id">) => void;
}) {
  const [name, setName] = useState(editing?.name || "");
  const [description, setDescription] = useState(editing?.description || "");
  const [color, setColor] = useState(editing?.color || "");
  const [category, setCategory] = useState(editing?.category || "tops");
  const [image, setImage] = useState(editing?.image || "");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const save = () => {
    if (!name.trim()) {
      toast.error("Please give the item a name.");
      return;
    }
    onSave({
      name: name.trim(),
      description: description.trim(),
      color: color.trim(),
      category,
      image,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#241638]/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-t-3xl max-h-[92vh] overflow-y-auto sm-fade-up">
        <div className="sticky top-0 bg-white border-b border-[#E9DCFB] px-5 py-4 flex items-center justify-between z-10">
          <h2 className="font-serif text-xl font-bold text-[#241638]">
            {editing ? "Edit Item" : "Add Clothing Item"}
          </h2>
          <button
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center hover:bg-[#E9DCFB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="space-y-2">
            <Label className="text-[#241638] text-xs font-semibold">
              Photo
            </Label>
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full h-44 rounded-2xl border-2 border-dashed border-[#B58AF0] bg-[#F1E8FF] flex flex-col items-center justify-center gap-2 hover:bg-[#E9DCFB] transition-colors overflow-hidden"
            >
              {image ? (
                <img
                  src={image}
                  alt="preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <span className="h-12 w-12 rounded-2xl bg-[#7041C8] flex items-center justify-center text-white">
                    <Upload className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-[#452477]">
                    Upload a photo
                  </span>
                  <span className="text-[11px] text-[#7A6890]">
                    JPG or PNG from your device
                  </span>
                </>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            {image && (
              <button
                onClick={() => setImage("")}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600"
              >
                Remove photo
              </button>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-[#241638] text-xs font-semibold">
              Name
            </Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Cream linen blouse"
              className="h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[#241638] text-xs font-semibold">
              Description
            </Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Fabric, fit, when you wear it..."
              rows={3}
              className="rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[#241638] text-xs font-semibold">
              Colour
            </Label>
            <Input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="e.g. Ivory, Lavender"
              className="h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[#241638] text-xs font-semibold">
              Category
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((c) => {
                const active = category === c.key;
                return (
                  <button
                    key={c.key}
                    onClick={() => setCategory(c.key)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-semibold transition-colors",
                      active
                        ? "bg-[#7041C8] text-white border-[#7041C8]"
                        : "bg-[#F1E8FF] text-[#452477] border-[#E9DCFB] hover:bg-[#E9DCFB]"
                    )}
                  >
                    <span className="text-base">{c.emoji}</span>
                    <span className="flex-1 text-left">{c.label}</span>
                    {active && <Check className="h-4 w-4" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-1 pb-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-2xl h-12 border-[#B58AF0] bg-[#F1E8FF] text-[#452477] hover:bg-[#E9DCFB] font-semibold"
            >
              Cancel
            </Button>
            <Button
              onClick={save}
              className="flex-1 rounded-2xl h-12 bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
            >
              {editing ? "Save Changes" : "Add Item"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}