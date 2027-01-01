import { useRef, useState } from "react";
import {
  Plus,
  Trash2,
  X,
  Upload,
  ShoppingBag,
  Check,
} from "lucide-react";
import { useApp } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export function WishlistScreen() {
  const { wishlist, addWish, deleteWish } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () =>
      setForm((f) => ({ ...f, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!form.name.trim()) {
      toast.error("Give the item a name.");
      return;
    }
    addWish(form);
    toast.success("Added to wishlist");
    setForm({ name: "", description: "", price: "", image: "" });
    setOpen(false);
  };

  return (
    <div className="px-5 pt-8 pb-6 space-y-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#241638]">
            Wishlist
          </h1>
          <p className="text-sm text-[#7A6890] mt-1">
            Pieces you'd love to add
          </p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold sm-shadow"
        >
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </header>

      {wishlist.length === 0 ? (
        <Card className="border border-dashed border-[#B58AF0] bg-[#F1E8FF] rounded-2xl">
          <CardContent className="p-8 text-center space-y-3">
            <span className="h-14 w-14 rounded-2xl bg-[#7041C8] flex items-center justify-center text-white mx-auto">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <p className="font-semibold text-[#241638]">
              Your wishlist is empty
            </p>
            <p className="text-xs text-[#7A6890]">
              Save items you want to buy so you don't forget them.
            </p>
            <Button
              onClick={() => setOpen(true)}
              className="rounded-2xl bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
            >
              <Plus className="h-4 w-4 mr-2" /> Add first item
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {wishlist.map((w) => (
            <Card
              key={w.id}
              className="border-[#E9DCFB] rounded-2xl bg-white sm-shadow-soft overflow-hidden"
            >
              <CardContent className="p-3 flex gap-3">
                <div className="h-20 w-20 rounded-xl bg-[#F1E8FF] flex items-center justify-center overflow-hidden shrink-0">
                  {w.image ? (
                    <img
                      src={w.image}
                      alt={w.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ShoppingBag className="h-6 w-6 text-[#7041C8]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-[#241638] text-sm truncate">
                      {w.name}
                    </p>
                    <button
                      onClick={() => {
                        deleteWish(w.id);
                        toast.success("Removed from wishlist");
                      }}
                      className="h-7 w-7 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {w.description && (
                    <p className="text-xs text-[#7A6890] line-clamp-2 mt-0.5">
                      {w.description}
                    </p>
                  )}
                  {w.price && (
                    <p className="text-sm font-bold text-[#7041C8] mt-1">
                      {w.price}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#241638]/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-t-3xl max-h-[92vh] overflow-y-auto sm-fade-up">
            <div className="sticky top-0 bg-white border-b border-[#E9DCFB] px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#241638]">
                Add to Wishlist
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="h-9 w-9 rounded-full bg-[#F1E8FF] text-[#7041C8] flex items-center justify-center hover:bg-[#E9DCFB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-5">
              <button
                onClick={() => fileRef.current?.click()}
                className="w-full h-40 rounded-2xl border-2 border-dashed border-[#B58AF0] bg-[#F1E8FF] flex flex-col items-center justify-center gap-2 hover:bg-[#E9DCFB] transition-colors overflow-hidden"
              >
                {form.image ? (
                  <img
                    src={form.image}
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

              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Name
                </Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Silk slip dress"
                  className="h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Description
                </Label>
                <Textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Where you'd wear it, size, brand..."
                  rows={3}
                  className="rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#241638] text-xs font-semibold">
                  Price (optional)
                </Label>
                <Input
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  placeholder="e.g. £89"
                  className="h-11 rounded-xl bg-[#FFFCF8] border-[#D9C6F5] text-[#241638] placeholder:text-[#A795C0] focus-visible:ring-2 focus-visible:ring-[#7041C8] focus-visible:border-[#7041C8]"
                />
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
                  onClick={submit}
                  className="flex-1 rounded-2xl h-12 bg-[#7041C8] hover:bg-[#5A2FA8] text-white font-semibold"
                >
                  <Check className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}