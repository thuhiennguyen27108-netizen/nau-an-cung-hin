"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { resolveIngredient } from "./ingredients";
import { DEFAULT_PREFS } from "./recommend";
import type { MealSlot, Preferences, WeekMenu } from "./types";

// Trạng thái dùng chung của ứng dụng. Hiện lưu trong localStorage của trình duyệt;
// khi có tài khoản + database, thay phần load/save bằng API.

export interface PantryItem { key: string; label: string; known: boolean }

interface HinState {
  ingredients: PantryItem[];
  prefs: Preferences;
  favorites: string[];
  menu: WeekMenu;
  user: { name: string; email: string } | null;
  /** Người dùng đã bấm "Khám phá món ngon" – giữ kết quả khi quay lại trang chủ */
  explored: boolean;
}

interface HinStore extends HinState {
  ready: boolean;
  addIngredients: (raws: string[]) => PantryItem[];
  removeIngredient: (key: string) => void;
  clearIngredients: () => void;
  setPrefs: (p: Partial<Preferences>) => void;
  resetPrefs: () => void;
  toggleFavorite: (slug: string) => boolean;
  setMeal: (day: string, slot: MealSlot, slug: string | null) => void;
  clearMenu: () => void;
  setUser: (u: HinState["user"]) => void;
  setExplored: (v: boolean) => void;
  toast: (msg: string) => void;
  toastMsg: string | null;
}

const KEY = "hin-state-v1";
const initial: HinState = { ingredients: [], prefs: DEFAULT_PREFS, favorites: [], menu: {}, user: null, explored: false };

const Ctx = createContext<HinStore | null>(null);

export function HinProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HinState>(initial);
  const [ready, setReady] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<HinState>;
        setState({ ...initial, ...saved, prefs: { ...DEFAULT_PREFS, ...saved.prefs } });
      }
    } catch { /* trình duyệt chặn storage – vẫn chạy bình thường */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bỏ qua */ }
  }, [state, ready]);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const stateRef = useRef(state);
  stateRef.current = state;

  const addIngredients = useCallback((raws: string[]) => {
    const current = stateRef.current.ingredients;
    const added: PantryItem[] = [];
    for (const raw of raws) {
      const r = resolveIngredient(raw);
      if (!r.key || current.some((i) => i.key === r.key) || added.some((i) => i.key === r.key)) continue;
      added.push(r);
    }
    if (added.length) {
      setState((s) => ({ ...s, ingredients: [...s.ingredients, ...added.filter((a) => !s.ingredients.some((i) => i.key === a.key))] }));
    }
    return added;
  }, []);

  const value = useMemo<HinStore>(() => ({
    ...state,
    ready,
    toastMsg,
    toast,
    addIngredients,
    removeIngredient: (key) => setState((s) => {
      const ingredients = s.ingredients.filter((i) => i.key !== key);
      return { ...s, ingredients, explored: s.explored && ingredients.length > 0 };
    }),
    clearIngredients: () => setState((s) => ({ ...s, ingredients: [], explored: false })),
    setExplored: (explored) => setState((s) => ({ ...s, explored })),
    setPrefs: (p) => setState((s) => ({ ...s, prefs: { ...s.prefs, ...p } })),
    resetPrefs: () => setState((s) => ({ ...s, prefs: DEFAULT_PREFS })),
    toggleFavorite: (slug) => {
      const has = state.favorites.includes(slug);
      setState((s) => ({ ...s, favorites: has ? s.favorites.filter((f) => f !== slug) : [...s.favorites, slug] }));
      return !has;
    },
    setMeal: (day, slot, slug) => setState((s) => {
      const d = { ...(s.menu[day] ?? {}) };
      if (slug) d[slot] = slug; else delete d[slot];
      return { ...s, menu: { ...s.menu, [day]: d } };
    }),
    clearMenu: () => setState((s) => ({ ...s, menu: {} })),
    setUser: (user) => setState((s) => ({ ...s, user })),
  }), [state, ready, toastMsg, toast, addIngredients]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useHin(): HinStore {
  const v = useContext(Ctx);
  if (!v) throw new Error("useHin phải nằm trong <HinProvider>");
  return v;
}

export const WEEK_DAYS = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
