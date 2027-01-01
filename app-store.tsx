import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Category =
  | "tops"
  | "trousers"
  | "skirts"
  | "dresses"
  | "jackets"
  | "shoes"
  | "bags"
  | "accessories";

export type Occasion =
  | "casual"
  | "work"
  | "family"
  | "party"
  | "formal"
  | "travel"
  | "celebration";

export interface ClothingItem {
  id: string;
  name: string;
  description: string;
  category: Category;
  color: string;
  image: string;
  createdAt: number;
}

export interface Outfit {
  id: string;
  name: string;
  itemIds: string[];
  occasion: Occasion;
  reason: string;
  favorite: boolean;
  createdAt: number;
}

export interface PlanEntry {
  id: string;
  date: string;
  outfitId: string;
  note: string;
}

export interface WishItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  stylePreference: string;
  favoriteColors: string;
  notifications: boolean;
  premium: boolean;
}

interface AppState {
  loading: boolean;
  user: UserProfile | null;
  items: ClothingItem[];
  outfits: Outfit[];
  plans: PlanEntry[];
  wishlist: WishItem[];
  chat: ChatMessage[];
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addItem: (item: Omit<ClothingItem, "id" | "createdAt">) => void;
  updateItem: (id: string, patch: Partial<ClothingItem>) => void;
  deleteItem: (id: string) => void;
  saveOutfit: (outfit: Omit<Outfit, "id" | "createdAt">) => void;
  toggleFavorite: (id: string) => void;
  deleteOutfit: (id: string) => void;
  addPlan: (plan: Omit<PlanEntry, "id">) => void;
  deletePlan: (id: string) => void;
  addWish: (wish: Omit<WishItem, "id" | "createdAt">) => void;
  deleteWish: (id: string) => void;
  pushChat: (msg: Omit<ChatMessage, "id" | "createdAt">) => void;
  clearChat: () => void;
  upgrade: () => void;
}

const AppContext = createContext<AppState | null>(null);

const uid = () => Math.random().toString(36).slice(2, 10);

const keyFor = (userId: string, field: string) => `stylemate:${userId}:${field}`;

function load<T>(userId: string, field: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(keyFor(userId, field));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(userId: string, field: string, value: T) {
  try {
    localStorage.setItem(keyFor(userId, field), JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [plans, setPlans] = useState<PlanEntry[]>([]);
  const [wishlist, setWishlist] = useState<WishItem[]>([]);
  const [chat, setChat] = useState<ChatMessage[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("stylemate:session");
      if (raw) {
        const parsed = JSON.parse(raw) as UserProfile;
        setUser(parsed);
      }
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!user) return;
    setItems(load(user.id, "items", []));
    setOutfits(load(user.id, "outfits", []));
    setPlans(load(user.id, "plans", []));
    setWishlist(load(user.id, "wishlist", []));
    setChat(load(user.id, "chat", []));
  }, [user]);

  useEffect(() => {
    if (user) save(user.id, "items", items);
  }, [user, items]);
  useEffect(() => {
    if (user) save(user.id, "outfits", outfits);
  }, [user, outfits]);
  useEffect(() => {
    if (user) save(user.id, "plans", plans);
  }, [user, plans]);
  useEffect(() => {
    if (user) save(user.id, "wishlist", wishlist);
  }, [user, wishlist]);
  useEffect(() => {
    if (user) save(user.id, "chat", chat);
  }, [user, chat]);

  const value = useMemo<AppState>(
    () => ({
      loading,
      user,
      items,
      outfits,
      plans,
      wishlist,
      chat,
      signIn: (name, email) => {
        const id = email.trim().toLowerCase();
        const profile: UserProfile = {
          id,
          name: name.trim() || "Style Lover",
          email: id,
          avatar: "",
          stylePreference: "Classic & Modern",
          favoriteColors: "Lavender, Blush, Ivory",
          notifications: true,
          premium: false,
        };
        localStorage.setItem("stylemate:session", JSON.stringify(profile));
        setUser(profile);
      },
      signOut: () => {
        localStorage.removeItem("stylemate:session");
        setUser(null);
      },
      updateProfile: (patch) => {
        setUser((prev) => {
          if (!prev) return prev;
          const next = { ...prev, ...patch };
          localStorage.setItem("stylemate:session", JSON.stringify(next));
          return next;
        });
      },
      addItem: (item) =>
        setItems((prev) => [
          { ...item, id: uid(), createdAt: Date.now() },
          ...prev,
        ]),
      updateItem: (id, patch) =>
        setItems((prev) =>
          prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
        ),
      deleteItem: (id) => setItems((prev) => prev.filter((it) => it.id !== id)),
      saveOutfit: (outfit) =>
        setOutfits((prev) => [
          { ...outfit, id: uid(), createdAt: Date.now() },
          ...prev,
        ]),
      toggleFavorite: (id) =>
        setOutfits((prev) =>
          prev.map((o) => (o.id === id ? { ...o, favorite: !o.favorite } : o))
        ),
      deleteOutfit: (id) =>
        setOutfits((prev) => prev.filter((o) => o.id !== id)),
      addPlan: (plan) => setPlans((prev) => [...prev, { ...plan, id: uid() }]),
      deletePlan: (id) => setPlans((prev) => prev.filter((p) => p.id !== id)),
      addWish: (wish) =>
        setWishlist((prev) => [
          { ...wish, id: uid(), createdAt: Date.now() },
          ...prev,
        ]),
      deleteWish: (id) => setWishlist((prev) => prev.filter((w) => w.id !== id)),
      pushChat: (msg) =>
        setChat((prev) => [
          ...prev,
          { ...msg, id: uid(), createdAt: Date.now() },
        ]),
      clearChat: () => setChat([]),
      upgrade: () =>
        setUser((prev) => {
          if (!prev) return prev;
          const next = { ...prev, premium: true };
          localStorage.setItem("stylemate:session", JSON.stringify(next));
          return next;
        }),
    }),
    [loading, user, items, outfits, plans, wishlist, chat]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "tops", label: "Tops", emoji: "👚" },
  { key: "trousers", label: "Trousers", emoji: "👖" },
  { key: "skirts", label: "Skirts", emoji: "🩱" },
  { key: "dresses", label: "Dresses", emoji: "👗" },
  { key: "jackets", label: "Jackets", emoji: "🧥" },
  { key: "shoes", label: "Shoes", emoji: "👠" },
  { key: "bags", label: "Bags", emoji: "👜" },
  { key: "accessories", label: "Accessories", emoji: "💍" },
];

export const OCCASIONS: { key: Occasion; label: string; emoji: string }[] = [
  { key: "casual", label: "Casual Outing", emoji: "☕" },
  { key: "work", label: "Work", emoji: "💼" },
  { key: "family", label: "Family Gathering", emoji: "🏡" },
  { key: "party", label: "Party", emoji: "🎉" },
  { key: "formal", label: "Formal Event", emoji: "🥂" },
  { key: "travel", label: "Travel", emoji: "✈️" },
  { key: "celebration", label: "Special Celebration", emoji: "🎂" },
];